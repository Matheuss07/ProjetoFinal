document.addEventListener('DOMContentLoaded', () => {
    const base = (document.getElementById('lmUrl')?.value || 'http://127.0.0.1:3007').trim();

    async function updateTelemetry() {
        try {
            const res = await fetch(base + '/api/telemetry');
            if (!res.ok) throw new Error('Falha na requisição');
            const data = await res.json();

            // Atualiza GPU
            document.getElementById('telGpuUtil').textContent = `${data.gpu.utilPct ?? '--'}%`;
            document.getElementById('telGpuName').textContent = data.gpu.name || 'Sem GPU';
            document.getElementById('barGpu').style.width = `${Math.min(100, data.gpu.utilPct || 0)}%`;

            // Atualiza VRAM
            const vramUsed = data.gpu.vramUsedMiB ?? '--';
            const vramTotal = data.gpu.vramTotalMiB ?? '--';
            const vramPct = data.gpu.vramPct ?? '--';
            document.getElementById('telVram').textContent = `${vramUsed} MiB`;
            document.getElementById('telVramPct').textContent = `${vramUsed} / ${vramTotal} MiB (${vramPct}%)`;
            document.getElementById('barVram').style.width = `${Math.min(100, data.gpu.vramPct || 0)}%`;

            // Atualiza Temp GPU e Power
            const tempC = data.gpu.tempC ?? '--';
            const powerW = data.gpu.powerW ?? '--';
            document.getElementById('telTemp').textContent = `${tempC} °C`;
            document.getElementById('telPower').textContent = `${powerW} W`;
            
            let barTempColor = '#22c55e';
            if (tempC >= 80) barTempColor = '#ef4444';
            else if (tempC >= 65) barTempColor = '#f59e0b';
            document.getElementById('barTemp').style.width = `${Math.min(100, data.gpu.tempC || 0)}%`;
            document.getElementById('barTemp').style.backgroundColor = barTempColor;

            // Atualiza CPU
            const cpuUtil = data.cpu.utilPct ?? '--';
            const cpuCores = data.cpu.cores ?? '--';
            document.getElementById('telCpu').textContent = `${cpuUtil}%`;
            document.getElementById('telCpuCores').textContent = `${cpuCores} threads`;
            document.getElementById('barCpu').style.width = `${Math.min(100, data.cpu.utilPct || 0)}%`;

            // Atualiza RAM
            const ramUsed = data.ram.usedGB ?? '--';
            const ramTotal = data.ram.totalGB ?? '--';
            const ramUtil = data.ram.utilPct ?? '--';
            document.getElementById('telRam').textContent = `${ramUsed} GB`;
            document.getElementById('telRamPct').textContent = `de ${ramTotal} GB (${ramUtil}%)`;
            document.getElementById('barRam').style.width = `${Math.min(100, data.ram.utilPct || 0)}%`;

        } catch (e) {
            console.error(e);
        }
    }

    updateTelemetry(); // Chama imediatamente
    setInterval(updateTelemetry, 1200); // Inicia polling a cada 1200ms
});