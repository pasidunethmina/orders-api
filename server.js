import { createServer } from 'node:http';
import { hostname } from 'node:os';

// Use the PORT setting if one is given, otherwise 8080.
const port = process.env.PORT || 8080;

// This function runs for every request.
const server = createServer((request, response) => {
  const sendJson = (status, body) => {
    response.writeHead(status, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(body));
  };

  const path = request.url.split('?')[0];

  if (path === '/') {
    sendJson(200, {
      service: 'orders-api',
      message: 'Hello from orders-api!',
      runningOn: hostname(),
    });
  } else if (path === '/healthz') {
    // Kubernetes calls this to check that the service is ready.
    sendJson(200, { status: 'ok' });
  } else {
    sendJson(404, { error: 'Not found' });
  }
});

server.listen(port, () => {
  console.log(`API is running at http://localhost:${port}`);
});

// Stop straight away when asked to. SIGINT is Ctrl+C, SIGTERM is "docker stop".
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    console.log('API is stopping');
    process.exit(0);
  });
}
