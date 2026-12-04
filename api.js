const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && req.url === '/api/message') {
    res.statusCode = 200;
    res.end(JSON.stringify({
      status: 'success',
      source: 'api.js',
      message: 'สวัสดีจาก Mock API (Node.js)',
      timestamp: new Date().toISOString()
    }));
    return;
  }
  
  res.statusCode = 404;
  res.end(JSON.stringify({
    status: 'error',
    message: 'ไม่พบเส้นทางที่ร้องขอ'
  }));
});

server.listen(PORT, () => {
  console.log(`Mock API กำลังทำงานที่ http://localhost:${PORT}/api/message`);
});