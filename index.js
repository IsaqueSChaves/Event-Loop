const http = require('http');

const blockMainThread = ({ seconds }) => {
  console.log(`Blocking the main thread for ${seconds} seconds`);
  const start = Date.now();
  while (Date.now() - start < seconds * 1000) {
    // Busy-wait: keeps the CPU spinning so no other code runs on the main thread.
  }
};

const findSomethingAtDatabase = ({ seconds }) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Found something!');
    }, seconds * 1000);
  });
};

const requestHandler = async (req, res) => {
  const url = req.url;

  if (url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello, World!');
    return;
  }

  if (url === '/block') {
    blockMainThread({ seconds: 5 });
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end('Blocked route!');
    return;
  }

  if (url === '/database-request') {
    await findSomethingAtDatabase({ seconds: 5 });
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end('Database route!');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
};

const server = http.createServer(requestHandler);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
