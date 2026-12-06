import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import net from 'node:net';
const py = process.argv[2] ?? 'python';
const server = net.createServer();
await new Promise((resolve, reject) => { server.on('error', reject); server.listen(0, '127.0.0.1', resolve); });
const port = server.address().port;
await new Promise(resolve => server.close(resolve));
const url = 'http://127.0.0.1:' + port;
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(GOOGLE|GCLOUD|ANALYTICS_MCP)/i.test(k)));
Object.assign(env, { GOOGLE_OAUTH_CLIENT_ID: 'local-synthetic-client', GOOGLE_OAUTH_CLIENT_SECRET: 'local-synthetic-only', PYTHONDONTWRITEBYTECODE:'1' });
const proc = spawn(py, ['-c','from analytics_mcp.server import run_server; run_server()', '--transport','http','--stateless-http','--oauth','--issuer-url',url,'--host','127.0.0.1','--port',String(port)], {env, stdio:['ignore','ignore','pipe']});
let diagnostics = '';
proc.stderr.on('data', d => { diagnostics += d; });
try {
  let metadata;
  for(let i=0;i<60;i++){
    try { metadata = await fetch(url + '/.well-known/oauth-authorization-server'); break; }
    catch { if(proc.exitCode!==null) break; await new Promise(r=>setTimeout(r,200)); }
  }
  assert.equal(metadata?.status,200,diagnostics.slice(-1000));
  assert.equal(new URL((await metadata.json()).issuer).href, new URL(url).href);
  const res=await fetch(url+'/mcp',{method:'POST',headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/list'})});
  assert.equal(res.status,401);
  assert.match(res.headers.get('www-authenticate')??'', /^Bearer\s.*resource_metadata=/i);
  console.log('Pinned upstream process: OAuth discovery matched issuer; anonymous tools/list returned 401 with Bearer resource metadata.');
} finally { proc.kill(); }
