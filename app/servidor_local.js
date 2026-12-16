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

function getRamData(cb) {
  const totalMem = os.totalmem();
  const fallback = () => {
    const usedMem = totalMem - os.freemem();
    cb({ usedGB: Number((usedMem / 1073741824).toFixed(2)), totalGB: Number((totalMem / 1073741824).toFixed(2)), utilPct: Number(((usedMem / totalMem) * 100).toFixed(1)) });
  };
  if (process.platform !== 'darwin') return fallback();
  execFile('vm_stat', [], { timeout: 2000 }, (err, stdout) => {
    if (err || !stdout) return fallback();
    const ps = stdout.match(/page size of (\d+) bytes/);
    const pageSize = ps ? parseInt(ps[1], 10) : 16384;
    const pages = (label) => { const m = stdout.match(new RegExp(label + ':\\s+(\\d+)')); return m ? parseInt(m[1], 10) : 0; };
    const usedMem = Math.min(totalMem, (pages('Pages active') + pages('Pages wired down') + pages('Pages occupied by compressor')) * pageSize);
    cb({ usedGB: Number((usedMem / 1073741824).toFixed(2)), totalGB: Number((totalMem / 1073741824).toFixed(2)), utilPct: Number(((usedMem / totalMem) * 100).toFixed(1)) });
  });
}

let macGpuNames = [];
if (process.platform === 'darwin') {
  execFile('system_profiler', ['SPDisplaysDataType'], { timeout: 5000 }, (err, stdout) => {
    if (!err && stdout) {
      for (const m of stdout.matchAll(/Chipset Model:\s*(.+)/g)) macGpuNames.push(m[1].trim());
    }
  });
}

function getGpuData(cb) {
  if (process.platform === 'darwin') {
    execFile('ioreg', ['-r', '-d', '1', '-w', '0', '-l', '-c', 'IOAccelerator'], { timeout: 2500 }, (err, stdout) => {
      if (err || !stdout) return cb(null);
      const blocks = stdout.split(/\+-o\s+/).slice(1);
      let best = null;
      for (const block of blocks) {
        const perfMatch = block.match(/"PerformanceStatistics"\s*=\s*\{([^}]*)\}/);
        if (!perfMatch) continue;
        const perf = perfMatch[1];
        const pick = (src, re) => { const m = src.match(re); return m ? parseFloat(m[1]) : null; };
        const modelMatch = block.match(/"model"\s*=\s*<?"([^"]+)"/);
        const clsMatch = block.match(/"IOClass"\s*=\s*"([^"]+)"/);
        const cls = clsMatch ? clsMatch[1] : '';
        let name = modelMatch ? modelMatch[1] : null;
        if (!name && /intel/i.test(cls)) name = macGpuNames.find(n => /intel/i.test(n)) || 'Intel GPU';
        if (!name && /amd|radeon/i.test(cls)) name = macGpuNames.find(n => /amd|radeon/i.test(n)) || 'AMD Radeon';
        if (!name) name = macGpuNames[0] || (os.cpus()[0]?.model || 'Apple GPU');

        const devUtil = pick(perf, /"Device Utilization %"=(\d+)/);
        const pstateUtil = pick(perf, /"Device Utilization % at cur p-state"=(\d+)/);
        const utilPct = (devUtil !== null && devUtil > 0) ? devUtil : (pstateUtil ?? devUtil ?? pick(perf, /"Renderer Utilization %"=(\d+)/) ?? pick(perf, /"GPU Activity\(%\)"=(\d+)/));

        let memBytes = pick(perf, /"In use system memory"=(\d+)/);
        if (memBytes === null) {
          const vid = pick(perf, /"inUseVidMemoryBytes"=(\d+)/);
          const sys = pick(perf, /"inUseSysMemoryBytes"=(\d+)/);
          if (vid !== null || sys !== null) memBytes = (vid || 0) + (sys || 0);
        }
        if (memBytes === null) memBytes = pick(perf, /"Alloc system memory"=(\d+)/) ?? pick(perf, /"gartUsedBytes"=(\d+)/) ?? pick(perf, /"vramUsedBytes"=(\d+)/);

        const vramUsed = memBytes !== null ? Math.round(memBytes / 1048576) : null;
        const vramTotal = pick(block, /"VRAM,totalMB"\s*=\s*(\d+)/) ?? Math.round(os.totalmem() / 1048576);
        const tempC = pick(perf, /"Temperature\(C\)"=(\d+)/);
        const powerW = pick(perf, /"Total Power\(W\)"=(\d+(?:\.\d+)?)/);
        const cand = { name, utilPct, vramUsedMiB: vramUsed, vramTotalMiB: vramTotal, vramPct: (vramUsed !== null && vramTotal > 0) ? Number(((vramUsed / vramTotal) * 100).toFixed(1)) : null, tempC, powerW };
        const score = (c) => ((c.utilPct || 0) * 100000) + (c.vramUsedMiB || 0);
        if (!best || score(cand) > score(best)) best = cand;
      }
      cb(best);
    });
    return;
  }
  execFile("nvidia-smi", ["--query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu,power.draw", "--format=csv,noheader,nounits"], { timeout: 2500 }, (err, stdout) => {
    let gpuData = null;
    if (!err && stdout) {
      const parts = stdout.trim().split(/\r?\n/)[0].split(",").map(s => s.trim());
      if (parts.length >= 6) {
        const vramUsed = parseFloat(parts[2]);
        const vramTotal = parseFloat(parts[3]);
        gpuData = { name: parts[0], utilPct: parseFloat(parts[1]), vramUsedMiB: vramUsed, vramTotalMiB: vramTotal, vramPct: vramTotal > 0 ? Number(((vramUsed / vramTotal) * 100).toFixed(1)) : null, tempC: parseFloat(parts[4]), powerW: parseFloat(parts[5]) };
      }
    }
    cb(gpuData);
  });
}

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
      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders });
        res.end(JSON.stringify({ error: 'LM Studio offline' }));
      } else {
        res.end();
      }
    });
    res.on('close', () => { if (!res.writableEnded) proxyReq.destroy(); });
    req.pipe(proxyReq);
    return;
  }

  if (req.method === "GET" && req.url.startsWith("/api/telemetry")) {
    getGpuData((gpuData) => {
      getRamData((ramData) => {
        const headers = { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' };
        const body = { gpu: gpuData, cpu: { utilPct: latestCpuPct, cores: os.cpus().length }, ram: ramData };
        res.writeHead(200, headers);
        res.end(JSON.stringify(body));
      });
    });
    return;
  }

  const cleanUrl = req.url.split('?')[0];
  const rel = (cleanUrl === '/' || cleanUrl === '') ? 'index.html' : cleanUrl.replace(/^\//, '');
  const filePath = path.resolve(__dirname, rel);
  if (filePath !== __dirname && !filePath.startsWith(__dirname + path.sep)) { res.writeHead(404); res.end(); return; }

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
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
    stream.pipe(res);
  });
});

server.listen(3007, '127.0.0.1', () => console.log('Servidor ARQC Time 7 rodando em http://127.0.0.1:3007'));