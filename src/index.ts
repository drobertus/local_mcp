import http from 'http';
import url from 'url';
let PORT = process.env.PORT || 3000;

export function handleRequest(req: any, res: any): void {
  const parsedUrl = url.parse(req.url, true);
  if (parsedUrl.pathname.startsWith('/mcp')) {
    if (parsedUrl.pathname === '/mcp/status') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', timestamp: new Date() }));
      return;
    }
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
}

const server = http.createServer(handleRequest);
server.listen(PORT, () => {
  console.log(`Local MCP server listening on port ${PORT}`);
});

