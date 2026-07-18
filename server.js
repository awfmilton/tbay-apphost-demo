const http = require('http');
const PORT = process.env.PORT || 8080;
http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end('<h1>Hello from tbay.tk app-host</h1><p>This Node app was cloned from GitHub and started by kodex on-demand provisioning. Stage A: deploy-your-project works.</p>');
}).listen(PORT, '0.0.0.0', () => console.log('tbay-apphost-demo listening on ' + PORT));
