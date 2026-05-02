# TestingSmarterAsp

A simple frontend application for testing cloud solutions.

## Files

- `index.html` — main app shell and UI.
- `styles.css` — styling for the tester interface.
- `app.js` — fetch-based endpoint tester with response status, latency, and logging.

## Usage

1. Open `index.html` in a browser.
2. Enter a cloud endpoint URL.
3. Choose `GET` or `POST`.
4. Add a JSON payload when using `POST`.
5. Click `Run Test`.

## Features

- endpoint connectivity testing
- response status reporting
- latency measurement
- content type detection
- response body preview

## Notes

- Browsers may block requests to endpoints that do not allow CORS.
- For best results, test cloud health endpoints or API routes that return JSON.
