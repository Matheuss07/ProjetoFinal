const os = require("os");
const { execFile } = require("child_process");
const http = require('http');
const fs = require('fs');
const path = require('path');

const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization' };

let prevCpu = getCpuTotals();
let latestCpuPct = 0;

function getCpuTotals() { let idle = 0, total = 0; for (const c of os.cpus()) { for (const v of Object.values(c.times)) total += v; idle += c.times.idle; } return { idle, total }; }

setInterval(() => { const cur = getCpuTotals(); const id = cur.idle - prevCpu.idle; const tot = cur.total - prevCpu.total; prevCpu = cur; if (tot > 0) latestCpuPct = Number((((tot - id) / tot) * 100).toFixed(1)); }, 1000);

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders);
    res.end();
    return;
  }

  if (req.url.startsWith('/v1/')) {
    const proxyReq = http.request({
      hostname: '127.0.0.1',
      port: 1234,
      path: req.url,
      method: req.method,
      headers: { ...req.headers, host: '127.0.0.1:1234' }
    }, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, { ...proxyRes.headers, ...corsHeaders });
      proxyRes.pipe(res);
    });
    proxyReq.on('error', () => {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders });
      res.end(JSON.stringify({ error: 'LM Studio offline' }));
    });
    req.pipe(proxyReq);
    return;
  }

  if (req.method === "GET" && req.url.startsWith("/api/telemetry")) {
    execFile("nvidia-smi", ["--query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu,power.draw", "--format=csv,noheader,nounits"], { timeout: 2500 }, (err, stdout) => {
      if (err) { res.writeHead(500, corsHeaders); res.end(JSON.stringify({ error: 'Nvidia smi failed' })); return; }
      const parts = stdout.trim().split(/\r?\n/)[0].split(",").map(s => s.trim());
      let gpuData = null;
      if (parts.length >= 6) {
        gpuData = { name: parts[0], utilPct: parseFloat(parts[1]), vramUsedMiB: parseFloat(parts[2]), vramTotalMiB: parseFloat(parts[3]), vramPct: Number(((parseFloat(parts[2]) / parseFloat(parts[3])) * 100).toFixed(1)), tempC: parseFloat(parts[4]), powerW: parseFloat(parts[5]) };
      }
      const totalMem = os.totalmem();
      const freeMem = os.freemem();
      const usedMem = totalMem - freeMem;
      const ramData = { usedGB: Number((usedMem / 1073741824).toFixed(2)), totalGB: Number((totalMem / 1073741824).toFixed(2)), utilPct: Number(((usedMem / totalMem) * 100).toFixed(1)) };
      const headers = { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' };
      const body = { gpu: gpuData, cpu: { utilPct: latestCpuPct, cores: os.cpus().length }, ram: ramData };
      res.writeHead(200, headers);
      res.end(JSON.stringify(body));
    });
    return;
  }

  const cleanUrl = req.url.split('?')[0];
  const rel = (cleanUrl === '/' || cleanUrl === '') ? 'index.html' : cleanUrl.replace(/^\//, '');
  const filePath = path.join(__dirname, rel);
  if (!filePath.startsWith(__dirname)) { res.writeHead(404); res.end(); return; }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) { res.writeHead(404); res.end(); return; }
    const mimeTypes = {
      '.html': 'text/html; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.json': 'application/json; charset=utf-8'
    };
    const contentType = mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(3007, '127.0.0.1', () => console.log('Servidor ARQC Time 7 rodando em http://127.0.0.1:3007'));