const http = require('http');

const server = http.createServer((req, res) => {
  if(req.url === '/api/hello') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ message: "Hello from backend!" }));
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(5000, () => console.log("Server running on port 5000"));
