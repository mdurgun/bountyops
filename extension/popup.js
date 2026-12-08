'use strict';

const ref = document.querySelector('#reference');
const note = document.querySelector('#note');
const button = document.querySelector('#copy');
const status = document.querySelector('#status');
let pageTitle = '';
let safeUrl = '';

function redactUrl(raw) {
  const url = new URL(raw);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Only web pages can be captured.');
  url.username = '';
  url.password = '';
  // Keep the path and parameter names useful for reproduction; drop values that
  // commonly carry session tokens, identifiers, or other private data.
  const names = [...url.searchParams.keys()];
  url.search = '';
  for (const name of names) url.searchParams.append(name, '[REDACTED]');
  url.hash = '';
  return url.toString();
}

async function readActiveTab() {
  const [tab] = await chrome.tabs.query({active: true, lastFocusedWindow: true});
  if (!tab?.url || !tab?.title) throw new Error('No readable web page is active.');
  pageTitle = tab.title;
  safeUrl = redactUrl(tab.url);
  ref.value = `${pageTitle}\n${safeUrl}`;
  button.disabled = false;
}

button.addEventListener('click', async () => {
  button.disabled = true;
  try {
    const cleanTitle = pageTitle.replace(/[\r\n]+/g, ' ').trim();
    const text = [`Page: ${cleanTitle}`, `URL: ${safeUrl}`, note.value.trim() ? `Research note: ${note.value.trim()}` : ''].filter(Boolean).join('\n');
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied. Paste it into a BountyOps finding or asset note.';
  } catch {
    status.textContent = 'Copy failed. Select the page reference and copy it manually.';
    button.disabled = false;
  }
});

readActiveTab().catch(error => {
  ref.value = error.message || 'Could not read the active page.';
  status.textContent = 'Open a normal web page, then reopen the extension.';
});
