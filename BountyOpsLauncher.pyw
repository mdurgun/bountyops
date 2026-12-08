"""Small Windows GUI to start and stop the local BountyOps server."""
from __future__ import annotations

import socket
import subprocess
import sys
import time
import tkinter as tk
import webbrowser
from pathlib import Path
from tkinter import messagebox

BASE = Path(__file__).resolve().parent
SERVER = BASE / "server.py"
URL = "http://127.0.0.1:8765"
CREATE_NO_WINDOW = getattr(subprocess, "CREATE_NO_WINDOW", 0)
server_process: subprocess.Popen | None = None


def server_is_up() -> bool:
    try:
        with socket.create_connection(("127.0.0.1", 8765), timeout=0.35):
            return True
    except OSError:
        return False


def start_and_open() -> None:
    global server_process
    if not SERVER.is_file():
        messagebox.showerror("BountyOps", "server.py was not found beside this launcher.")
        return
    if not server_is_up():
        try:
            server_process = subprocess.Popen(
                [sys.executable, str(SERVER)], cwd=BASE, stdin=subprocess.DEVNULL,
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                creationflags=CREATE_NO_WINDOW, close_fds=True,
            )
        except OSError as exc:
            messagebox.showerror("BountyOps", f"Could not start the local server.\n\n{exc}")
            return
        deadline = time.monotonic() + 8
        while time.monotonic() < deadline:
            if server_is_up():
                break
            if server_process.poll() is not None:
                messagebox.showerror("BountyOps", "The local server stopped during startup. Check that Python 3.10 or newer is installed.")
                return
            window.update_idletasks()
            time.sleep(0.15)
    if server_is_up():
        status.set("Local workspace is running.")
        webbrowser.open(URL)
        refresh_status()
    else:
        status.set("The server did not respond. Check your Python installation.")


def open_workspace() -> None:
    if server_is_up():
        webbrowser.open(URL)
        status.set("Opened BountyOps in your browser.")
    else:
        status.set("Start the local server first.")


def stop_server() -> None:
    global server_process
    if server_process is not None and server_process.poll() is None:
        server_process.terminate()
        try:
            server_process.wait(timeout=3)
        except subprocess.TimeoutExpired:
            server_process.kill()
        server_process = None
        status.set("Local server stopped.")
    elif server_is_up():
        status.set("A server is running, but this launcher did not start it. Close that server from its own launcher.")
    else:
        status.set("Local server is already stopped.")
    refresh_status()


def refresh_status() -> None:
    if server_is_up():
        indicator.config(text="●  Ready on this computer", fg="#64c99a")
    else:
        indicator.config(text="○  Not running", fg="#aab7c2")
    window.after(1200, refresh_status)


def close_window() -> None:
    if server_process is not None and server_process.poll() is None:
        stop_server()
    window.destroy()


window = tk.Tk()
window.title("BountyOps")
window.geometry("360x275")
window.resizable(False, False)
window.configure(bg="#101820")
tk.Label(window, text="BountyOps", bg="#101820", fg="#e8edf3", font=("Segoe UI", 18, "bold")).pack(anchor="w", padx=22, pady=(20, 2))
tk.Label(window, text="Local bug bounty workbench", bg="#101820", fg="#aab7c2", font=("Segoe UI", 10)).pack(anchor="w", padx=22)
indicator = tk.Label(window, text="○  Not running", bg="#101820", fg="#aab7c2", font=("Segoe UI", 10))
indicator.pack(anchor="w", padx=22, pady=(16, 4))
status = tk.StringVar(value="Your encrypted workspace stays in this browser.")
tk.Label(window, textvariable=status, wraplength=315, justify="left", bg="#101820", fg="#bdc8cf", font=("Segoe UI", 9), height=2).pack(anchor="w", padx=22, pady=(0, 10))
tk.Button(window, text="Start BountyOps and open", command=start_and_open, bg="#a1e6c7", fg="#12231d", relief="flat", font=("Segoe UI", 10, "bold"), padx=12, pady=8).pack(fill="x", padx=22)
row = tk.Frame(window, bg="#101820")
row.pack(fill="x", padx=22, pady=8)
tk.Button(row, text="Open workspace", command=open_workspace, bg="#1b2a35", fg="#e8edf3", relief="flat", padx=8, pady=6).pack(side="left", expand=True, fill="x", padx=(0, 4))
tk.Button(row, text="Stop server", command=stop_server, bg="#1b2a35", fg="#e8edf3", relief="flat", padx=8, pady=6).pack(side="left", expand=True, fill="x", padx=(4, 0))
tk.Label(window, text="Only listens on this computer · no cloud account", bg="#101820", fg="#718395", font=("Segoe UI", 8)).pack(anchor="w", padx=22, pady=(1, 0))
window.protocol("WM_DELETE_WINDOW", close_window)
refresh_status()
window.mainloop()
