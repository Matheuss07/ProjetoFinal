document.addEventListener('DOMContentLoaded', () => {
    async function updateTelemetry() {
        const base = (document.getElementById('lmUrl')?.value || 'http://127.0.0.1:3007').trim().replace(/\/+$/, '');
        try {
            const res = await fetch(base + '/api/telemetry');
            if (!res.ok) throw new Error('Falha na requisição');
            const data = await res.json();
            const gpu = data.gpu || {};
            const cpu = data.cpu || {};
            const ram = data.ram || {};

            // Atualiza GPU
            document.getElementById('telGpuUtil').textContent = `${gpu.utilPct ?? '--'}%`;
            document.getElementById('telGpuName').textContent = gpu.name || 'Sem GPU';
            document.getElementById('barGpu').style.width = `${Math.min(100, gpu.utilPct || 0)}%`;

            // Atualiza VRAM
            const vramUsed = gpu.vramUsedMiB ?? '--';
            const vramTotal = gpu.vramTotalMiB ?? '--';
            const vramPct = gpu.vramPct ?? '--';
            document.getElementById('telVram').textContent = `${vramUsed} MiB`;
            document.getElementById('telVramPct').textContent = `${vramUsed} / ${vramTotal} MiB (${vramPct}%)`;
            document.getElementById('barVram').style.width = `${Math.min(100, gpu.vramPct || 0)}%`;

            // Atualiza Temp GPU e Power
            const tempC = gpu.tempC ?? '--';
            const powerW = gpu.powerW ?? '--';
            document.getElementById('telTemp').textContent = `${tempC} °C`;
            document.getElementById('telPower').textContent = `${powerW} W`;
            
            let barTempColor = '#22c55e';
            if (typeof tempC === 'number' && tempC >= 80) barTempColor = '#ef4444';
            else if (typeof tempC === 'number' && tempC >= 65) barTempColor = '#f59e0b';
            document.getElementById('barTemp').style.width = `${Math.min(100, gpu.tempC || 0)}%`;
            document.getElementById('barTemp').style.backgroundColor = barTempColor;

            // Atualiza CPU
            const cpuUtil = cpu.utilPct ?? '--';
            const cpuCores = cpu.cores ?? '--';
            document.getElementById('telCpu').textContent = `${cpuUtil}%`;
            document.getElementById('telCpuCores').textContent = `${cpuCores} threads`;
            document.getElementById('barCpu').style.width = `${Math.min(100, cpu.utilPct || 0)}%`;

            // Atualiza RAM
            const ramUsed = ram.usedGB ?? '--';
            const ramTotal = ram.totalGB ?? '--';
            const ramUtil = ram.utilPct ?? '--';
            document.getElementById('telRam').textContent = `${ramUsed} GB`;
            document.getElementById('telRamPct').textContent = `de ${ramTotal} GB (${ramUtil}%)`;
            document.getElementById('barRam').style.width = `${Math.min(100, ram.utilPct || 0)}%`;

        } catch (e) {
            console.error(e);
        } finally {
            setTimeout(updateTelemetry, 1200);
        }
    }

    updateTelemetry();
});