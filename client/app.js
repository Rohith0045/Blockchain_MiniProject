const output = document.getElementById('output');

async function sendRequest(url, payload) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return response.json();
}

document.getElementById('createForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = new FormData(event.target);
  const payload = Object.fromEntries(form.entries());
  output.textContent = JSON.stringify(await sendRequest('/assets', payload), null, 2);
});

document.getElementById('transferForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = new FormData(event.target);
  const payload = Object.fromEntries(form.entries());
  output.textContent = JSON.stringify(await sendRequest('/transfer', payload), null, 2);
});

document.getElementById('readForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const assetId = new FormData(event.target).get('assetId');
  const response = await fetch(`/assets/${encodeURIComponent(assetId)}`);
  output.textContent = JSON.stringify(await response.json(), null, 2);
});

document.getElementById('historyForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const assetId = new FormData(event.target).get('assetId');
  const response = await fetch(`/assets/${encodeURIComponent(assetId)}/history`);
  output.textContent = JSON.stringify(await response.json(), null, 2);
});
