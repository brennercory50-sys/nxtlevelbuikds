import http from 'node:http';

// Audit-only loopback gateway: no external requests, no mutations, and no
// production deployment. Remove HTTP upgrade headers ONLY on this test origin.
const server=http.createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method)||!req.url?.startsWith('/')||req.url.startsWith('//')){
    res.writeHead(403);res.end('External or mutating request denied');return;
  }
  if(req.url.startsWith('/api/')&&!req.url.startsWith('/api/health')){
    res.writeHead(403);res.end('API denied in benchmark');return;
  }
  const headers={...req.headers,host:'127.0.0.1:3000'};
  delete headers['proxy-connection'];delete headers.connection;
  const upstream=http.request({hostname:'127.0.0.1',port:3000,path:req.url,method:req.method,headers},incoming=>{
    const responseHeaders={...incoming.headers};
    delete responseHeaders['strict-transport-security'];
    delete responseHeaders.connection;
    if(typeof responseHeaders['content-security-policy']==='string'){
      responseHeaders['content-security-policy']=responseHeaders['content-security-policy'].split(';').filter(d=>d.trim()!=='upgrade-insecure-requests').join(';');
    }
    res.writeHead(incoming.statusCode??502,responseHeaders);incoming.pipe(res);
  });
  upstream.on('error',()=>{if(!res.headersSent)res.writeHead(502);res.end('Local upstream failed');});
  req.pipe(upstream);
});
server.on('connect',(_req,socket)=>socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n'));
server.listen(3001,'127.0.0.1',()=>console.log('Benchmark gateway listening on 127.0.0.1:3001'));
