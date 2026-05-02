const endpointInput = document.getElementById('endpoint');
const payloadInput = document.getElementById('payload');
const runButton = document.getElementById('runTest');
const clearButton = document.getElementById('clearLog');
const statusEl = document.getElementById('status');
const latencyEl = document.getElementById('latency');
const contentTypeEl = document.getElementById('contentType');
const logEl = document.getElementById('log');

function formatMs(ms) {
  return `${ms.toFixed(2)} ms`;
}

function updateResult(status, latency, contentType, log) {
  statusEl.textContent = status;
  latencyEl.textContent = latency;
  contentTypeEl.textContent = contentType;
  logEl.textContent = log;
}

function safeParseJSON(value) {
  try {
    return JSON.stringify(JSON.parse(value), null, 2);
  } catch {
    return value;
  }
}

async function runTest() {
  const url = endpointInput.value.trim();
  if (!url) {
    updateResult('Invalid URL', '—', '—', 'Please enter a valid cloud endpoint URL.');
    return;
  }

  const method = document.querySelector('input[name="method"]:checked').value;
  const payloadText = payloadInput.value.trim();
  const requestOptions = {
    method,
    headers: {
      'Accept': 'application/json',
    },
  };

  if (method === 'POST' && payloadText) {
    try {
      requestOptions.body = JSON.stringify(JSON.parse(payloadText));
      requestOptions.headers['Content-Type'] = 'application/json';
    } catch (error) {
      updateResult('Bad payload', '—', '—', 'Request body must contain valid JSON.');
      return;
    }
  }

  const start = performance.now();
  updateResult('Testing...', '—', '—', `Sending ${method} request to ${url}`);

  try {
    const response = await fetch(url, requestOptions);
    const duration = performance.now() - start;
    const contentType = response.headers.get('content-type') || 'unknown';
    let bodyText = await response.text();

    if (contentType.includes('application/json')) {
      bodyText = safeParseJSON(bodyText);
    }

    const healthCheck = [];
    healthCheck.push(`Status code: ${response.status} ${response.statusText}`);
    healthCheck.push(`Content type: ${contentType}`);
    healthCheck.push(`Latency: ${formatMs(duration)}`);
    healthCheck.push('---');
    healthCheck.push('Response body:');
    healthCheck.push(bodyText || '<empty response>');

    updateResult(
      `${response.status} ${response.statusText}`,
      formatMs(duration),
      contentType,
      healthCheck.join('\n')
    );
  } catch (error) {
    const duration = performance.now() - start;
    updateResult('Request failed', formatMs(duration), '—', `Network or CORS error:\n${error.message}`);
  }
}

function clearLog() {
  endpointInput.value = '';
  payloadInput.value = '';
  updateResult('—', '—', '—', 'Enter an endpoint and run the test.');
}

runButton.addEventListener('click', runTest);
clearButton.addEventListener('click', clearLog);
