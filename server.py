"""Local, scope-checked runner for installed ProjectDiscovery CLI tools."""
from __future__ import annotations

import json
import os
import re
import secrets
import shutil
import subprocess
import threading
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data" / "jobs"
DATA.mkdir(parents=True, exist_ok=True)
TOKEN = secrets.token_urlsafe(32)
LOCK = threading.Lock()
JOBS: dict[str, dict] = {}
TOOLS = {"subfinder": ("subfinder", "subdomains.txt"), "httpx": ("httpx", "httpx.jsonl"),
         "katana": ("katana", "katana.jsonl"), "nuclei": ("nuclei", "nuclei.jsonl")}
MAX_TARGETS = 500


def hostname(value: str) -> str:
    value = str(value or "").strip()
    if not value or len(value) > 2048:
        return ""
    try:
        parsed = urlsplit(value if "://" in value else "https://" + value)
        if parsed.username or parsed.password:
            return ""
        host = (parsed.hostname or "").rstrip(".").lower()
        if not host or any(c not in "abcdefghijklmnopqrstuvwxyz0123456789.-:" for c in host):
            return ""
        return host
    except ValueError:
        return ""


def matches(host: str, rule: str) -> bool:
    rule = str(rule or "").strip().lower()
    wildcard = rule.startswith("*.")
    root = hostname(rule[2:] if wildcard else rule)
    if not host or not root:
        return False
    if wildcard:
        return host != root and host.endswith("." + root)
    return host == root


def check_scope(host: str, include: list[str], exclude: list[str]) -> bool:
    if any(matches(host, r) for r in exclude):
        return False
    return any(matches(host, r) for r in include)


def clean_targets(body: dict) -> list[str]:
    include = body.get("include") or []
    exclude = body.get("exclude") or []
    targets = body.get("targets") or []
    if not isinstance(include, list) or not isinstance(exclude, list) or not isinstance(targets, list):
        raise ValueError("Scope and target lists must be arrays.")
    if len(targets) > MAX_TARGETS:
        raise ValueError(f"Limit each run to {MAX_TARGETS} targets.")
    clean = []
    for target in targets:
        host = hostname(target)
        if not host or not check_scope(host, include, exclude):
            raise ValueError(f"Target blocked by scope check: {str(target)[:180]}")
        if "://" in str(target):
            u = urlsplit(str(target))
            if u.scheme.lower() not in ("http", "https"):
                raise ValueError(f"Only HTTP(S) targets are accepted: {str(target)[:180]}")
            clean.append(f"{u.scheme.lower()}://{u.netloc}{u.path or ''}{('?' + u.query) if u.query else ''}")
        else:
            clean.append("https://" + host)
    return list(dict.fromkeys(clean))


def roots_from_scope(include: list[str], exclude: list[str]) -> list[str]:
    roots = []
    for rule in include:
        rule = str(rule or "").strip().lower()
        root = hostname(rule[2:] if rule.startswith("*.") else rule)
        # A wildcard program scope does not include its apex, but querying
        # passive DNS sources for that root is useful for discovering children.
        if root and not any(matches(root, r) for r in exclude) and root not in roots:
            roots.append(root)
    if not roots:
        raise ValueError("Add at least one in-scope root domain first.")
    return roots


def update_job(job: dict) -> None:
    proc = job.get("process")
    if proc and job["status"] in ("Running", "Stopping"):
        code = proc.poll()
        if code is not None:
            for handle in job.pop("handles", []):
                try:
                    handle.close()
                except Exception:
                    pass
            job["status"] = "Complete" if code == 0 else ("Stopped" if job.get("stopping") else "Failed")
            job["exit_code"] = code
            job["finished_at"] = time.time()


def public_job(job: dict) -> dict:
    update_job(job)
    return {k: job.get(k) for k in ("id", "tool", "status", "started_at", "finished_at", "exit_code", "target_count", "command", "result_name", "error")}


class Handler(BaseHTTPRequestHandler):
    server_version = "BountyOpsLocal/0.1"

    def log_message(self, fmt, *args):
        return

    def send_bytes(self, status: int, content: bytes, kind: str, extra: dict | None = None):
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(content)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "same-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header("Content-Security-Policy", "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'")
        self.send_header("Cache-Control", "no-store")
        if extra:
            for k, v in extra.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(content)

    def send_json(self, status: int, value):
        self.send_bytes(status, json.dumps(value).encode("utf-8"), "application/json; charset=utf-8")

    def authorized(self) -> bool:
        origin = self.headers.get("Origin")
        expected = f"http://127.0.0.1:{self.server.server_port}"
        if origin and origin != expected:
            self.send_json(403, {"error": "Cross-origin requests are blocked."})
            return False
        if self.headers.get("X-BountyOps-Token") != TOKEN:
            self.send_json(403, {"error": "Local session token missing or invalid."})
            return False
        return True

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/session":
            return self.send_json(200, {"token": TOKEN})
        if path.startswith("/api/") and not self.authorized():
            return
        if path == "/api/tools":
            return self.send_json(200, {name: {"installed": bool(shutil.which(binary)), "binary": binary} for name, (binary, _) in TOOLS.items()})
        if path == "/api/jobs":
            with LOCK:
                return self.send_json(200, [public_job(j) for j in sorted(JOBS.values(), key=lambda x: x["started_at"], reverse=True)[:30]])
        if path.startswith("/api/jobs/") and path.endswith("/result"):
            job_id = path.split("/")[3]
            with LOCK:
                job = JOBS.get(job_id)
                if not job:
                    return self.send_json(404, {"error": "Job not found."})
                update_job(job)
                if job["status"] not in ("Complete", "Failed", "Stopped"):
                    return self.send_json(409, {"error": "Result is not ready."})
                file_path = job["result_path"]
                name = job["result_name"]
            if not file_path.exists():
                return self.send_json(404, {"error": "The tool did not produce a result file."})
            data = file_path.read_bytes()
            return self.send_bytes(200, data, "application/octet-stream", {"Content-Disposition": f'attachment; filename="{name}"'})
        if path.startswith("/api/"):
            return self.send_json(404, {"error": "Unknown API route."})
        files = {"/": ("index.html", "text/html; charset=utf-8"), "/index.html": ("index.html", "text/html; charset=utf-8"),
                 "/app.js": ("app.js", "text/javascript; charset=utf-8"), "/styles.css": ("styles.css", "text/css; charset=utf-8")}
        entry = files.get(path)
        if not entry:
            return self.send_json(404, {"error": "Not found."})
        file_name, kind = entry
        return self.send_bytes(200, (ROOT / file_name).read_bytes(), kind)

    def read_body(self):
        try:
            n = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            raise ValueError("Invalid content length.")
        if n <= 0 or n > 1_000_000:
            raise ValueError("Request body must be between 1 byte and 1 MB.")
        return json.loads(self.rfile.read(n))

    def do_POST(self):
        if not self.authorized():
            return
        path = urlsplit(self.path).path
        try:
            body = self.read_body()
        except Exception as exc:
            return self.send_json(400, {"error": str(exc)})
        if path == "/api/jobs":
            return self.start_job(body)
        if path.startswith("/api/jobs/") and path.endswith("/stop"):
            return self.stop_job(path.split("/")[3])
        return self.send_json(404, {"error": "Unknown API route."})

    def start_job(self, body: dict):
        tool = body.get("tool")
        if tool not in TOOLS:
            return self.send_json(400, {"error": "Unsupported tool."})
        if body.get("authorized") is not True:
            return self.send_json(403, {"error": "Explicit authorization confirmation is required."})
        with LOCK:
            active = sum(1 for j in JOBS.values() if j["status"] in ("Running", "Stopping"))
        if active >= 2:
            return self.send_json(429, {"error": "Two local runs are already active. Wait for one to finish first."})
        if not isinstance(body.get("include"), list) or not isinstance(body.get("exclude"), list):
            return self.send_json(400, {"error": "Define include and exclude scope first."})
        rate = body.get("rate", 3)
        if not isinstance(rate, int) or not 1 <= rate <= 5:
            return self.send_json(400, {"error": "Rate must be between 1 and 5 requests per second."})
        try:
            targets = clean_targets(body)
            if tool == "subfinder":
                roots = roots_from_scope(body["include"], body["exclude"])
            else:
                if not targets:
                    raise ValueError("Add at least one eligible asset first.")
                roots = []
        except Exception as exc:
            return self.send_json(400, {"error": str(exc)})
        binary, result_name = TOOLS[tool]
        executable = shutil.which(binary)
        if not executable:
            return self.send_json(409, {"error": f"{binary} is not installed or not on PATH."})
        job_id = uuid.uuid4().hex[:12]
        folder = DATA / job_id
        folder.mkdir(parents=True, exist_ok=False)
        target_path = folder / "targets.txt"
        target_path.write_text("\n".join(targets) + ("\n" if targets else ""), encoding="utf-8")
        result_path = folder / result_name
        if tool == "subfinder":
            args = [executable, "-d", ",".join(roots), "-silent", "-o", str(result_path)]
        elif tool == "httpx":
            args = [executable, "-l", str(target_path), "-json", "-status-code", "-title", "-tech-detect", "-rl", str(rate), "-o", str(result_path)]
        elif tool == "katana":
            args = [executable, "-list", str(target_path), "-silent", "-depth", "2", "-c", "2", "-rl", "2", "-fs", "fqdn", "-j", "-o", str(result_path)]
        else:
            args = [executable, "-l", str(target_path), "-rl", str(rate), "-c", str(rate), "-severity", "info,low,medium", "-jsonl", "-o", str(result_path)]
        stdout = (folder / "stdout.log").open("wb")
        stderr = (folder / "stderr.log").open("wb")
        try:
            kwargs = {"cwd": str(folder), "stdout": stdout, "stderr": stderr, "stdin": subprocess.DEVNULL, "shell": False}
            if os.name == "nt":
                kwargs["creationflags"] = subprocess.CREATE_NEW_PROCESS_GROUP
            else:
                kwargs["start_new_session"] = True
            proc = subprocess.Popen(args, **kwargs)
        except Exception as exc:
            stdout.close(); stderr.close()
            shutil.rmtree(folder, ignore_errors=True)
            return self.send_json(500, {"error": f"Could not start {tool}: {exc}"})
        displayed = " ".join((Path(executable).name, *args[1:]))
        job = {"id": job_id, "tool": tool, "status": "Running", "started_at": time.time(), "process": proc,
               "handles": [stdout, stderr], "target_count": len(roots) if tool == "subfinder" else len(targets),
               "command": displayed, "result_name": result_name, "result_path": result_path, "folder": folder}
        with LOCK:
            JOBS[job_id] = job
        return self.send_json(202, public_job(job))

    def stop_job(self, job_id: str):
        with LOCK:
            job = JOBS.get(job_id)
            if not job:
                return self.send_json(404, {"error": "Job not found."})
            update_job(job)
            if job["status"] != "Running":
                return self.send_json(409, {"error": "Job is not running."})
            job["stopping"] = True
            job["status"] = "Stopping"
            try:
                job["process"].terminate()
            except Exception as exc:
                return self.send_json(500, {"error": f"Could not stop job: {exc}"})
        return self.send_json(200, public_job(job))


def main():
    server = ThreadingHTTPServer(("127.0.0.1", 8765), Handler)
    server.daemon_threads = True
    print("BountyOps is listening at http://127.0.0.1:8765")
    print("The local runner only starts allowlisted ProjectDiscovery tools after explicit confirmation.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping BountyOps local server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
