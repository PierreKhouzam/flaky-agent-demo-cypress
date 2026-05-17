'use strict';

const http = require('http');

const PORT = 4322;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === '/' || url.pathname === '/stable') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<!DOCTYPE html><html><body>
      <h1 id="title">Demo App</h1>
      <button id="submit-btn">Submit</button>
      <p id="status">ready</p>
    </body></html>`);
    return;
  }

  // Broken page: .confirm-button intentionally absent
  if (url.pathname === '/broken') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<!DOCTYPE html><html><body>
      <h1>Broken Page</h1>
    </body></html>`);
    return;
  }

  // Flaky animation: element appears after random delay 80–400ms
  if (url.pathname === '/animated') {
    const delay = 80 + Math.floor(Math.random() * 320);
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<!DOCTYPE html><html><body>
      <h1>Animated Page</h1>
      <script>
        setTimeout(function() {
          var el = document.createElement('div');
          el.id = 'animated-content';
          el.textContent = 'Loaded';
          document.body.appendChild(el);
        }, ${delay});
      </script>
    </body></html>`);
    return;
  }

  // Flaky API: 503 ~40% of runs
  if (url.pathname === '/api/data') {
    if (Math.random() < 0.4) {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'service unavailable' }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ items: [1, 2, 3], total: 3 }));
    return;
  }

  res.writeHead(404);
  res.end();
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Mock server on http://localhost:${PORT}`));
}

module.exports = server;
