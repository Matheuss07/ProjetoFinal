const HISTORY_KEY = 'arqc_time7_history'; let loadedModel = 'qwen3.5-4b@q4_k_m';
const $ = (id) => document.getElementById(id);
function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

window.convertNumbers = (decVal) => {
    const v = (decVal !== undefined && decVal !== null) ? parseInt(decVal, 10) : parseInt($('convDec').value, 10);
    $('convBin').value = isNaN(v) ? '' : v.toString(2);
    $('convHex').value = isNaN(v) ? '' : v.toString(16).toUpperCase();
};

async function checkConnection() {
    const base = $('lmUrl').value.trim();
    try {
        const res = await fetch(base + '/v1/models');
        if (res.ok) {
            const j = await res.json();
            if (Array.isArray(j.data) && j.data.length > 0) {
                loadedModel = j.data[0].id;
                $('lmStatus').textContent = 'Conectado (' + j.data.length + ' modelos)';
                $('lmStatus').style.color = '#22c55e';
                return;
            }
        }
        throw new Error('Erro API');
    } catch (e) {
        loadedModel = 'qwen3.5-4b@q4_k_m';
        $('lmStatus').textContent = 'Desconectado';
        $('lmStatus').style.color = '#ef4444';
    }
}

async function sendChat() {
    const prompt = $('promptInput').value.trim();
    if (!prompt) return;
    $('promptInput').value = '';
    const base = $('lmUrl').value.trim();
    let fullResponse = '', totalTokens = 0, ttftMs = 0, startTime = Date.now(), tps = '0';
    $('chatOutput').innerHTML = '<strong>Você:</strong> ' + escapeHtml(prompt) + '<br><span style="color:#94a3b8">⏳ Gerando resposta...</span>';
    try {
        const res = await fetch(base + '/v1/chat/completions', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: loadedModel, messages: [{ role: 'system', content: 'Você é um consultor de Arquitetura de Computadores. Responda de forma clara e objetiva em português.' }, { role: 'user', content: prompt }], stream: true, temperature: 0.4, max_tokens: 1024, reasoning_effort: 'none' })
        });
        const reader = res.body.getReader();
        const dec = new TextDecoder('utf-8');
        let buffer = '';
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += dec.decode(value, { stream: true });
            const lines = buffer.split(/\r?\n/);
            buffer = lines.pop() || '';
            for (const line of lines) {
                if (!line.startsWith('data:')) continue;
                const raw = line.substring(5).trim();
                if (raw === '[DONE]') continue;
                try {
                    const data = JSON.parse(raw);
                    const delta = data.choices?.[0]?.delta || {};
                    const content = delta.content || delta.reasoning_content || '';
                    if (content) {
                        totalTokens++;
                        if (ttftMs === 0) ttftMs = Date.now() - startTime;
                        fullResponse += content;
                        const elapsedMs = Math.max(1, Date.now() - startTime);
                        tps = (totalTokens / (elapsedMs / 1000)).toFixed(2);
                        $('chatOutput').innerHTML = '<strong>Você:</strong> ' + escapeHtml(prompt) + '<br><br><div style="color:#f1f5f9; white-space:pre-wrap;">' + escapeHtml(fullResponse) + '</div>';
                        $('metricTtft').textContent = 'TTFT: ' + ttftMs + ' ms';
                        $('metricTps').textContent = 'TPS: ' + tps + ' tok/s';
                        $('metricTokens').textContent = 'Tokens: ' + totalTokens;
                        $('metricTime').textContent = 'Tempo: ' + (elapsedMs / 1000).toFixed(2) + ' s';
                    }
                } catch (e) {}
            }
        }
    } catch (e) {
        $('chatOutput').innerHTML += '<br><span style="color:#ef4444">Erro: ' + escapeHtml(e.message) + '</span>';
        return;
    }
    const prev = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    prev.unshift({ timestamp: Date.now(), prompt, response: fullResponse, tps, ttftMs, tokens: totalTokens });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(prev));
    renderHistory();
}

function calculateParams() {
    const params = parseFloat($('calcParams').value) || 4;
    const quant = parseInt($('calcQuant').value, 10) || 4;
    const vram = parseFloat($('calcVram').value) || 6;
    const band = parseFloat($('calcBand').value) || 192;
    const sizeGB = params * (quant / 8) * 1.2;
    const tetoTps = (band / sizeGB).toFixed(1);
    const cabe = sizeGB <= vram ? 'Cabe na VRAM' : 'Estoura VRAM (offload PCIe/swap)';
    $('calcResult').innerHTML = `VRAM: ${vram} GB | Modelo: ${params}B @ ${quant}-bit | Tamanho: ${sizeGB.toFixed(2)} GB (${cabe}) | Teto TPS: ${tetoTps} tok/s`;
}

window.loadHistoryItem = (i) => {
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    const item = history[i];
    if (!item) return;
    $('chatOutput').innerHTML = '<strong>Prompt:</strong> ' + escapeHtml(item.prompt) + '<br><br><div style="color:#f1f5f9; white-space:pre-wrap;">' + escapeHtml(item.response) + '</div>';
    $('metricTtft').textContent = 'TTFT: ' + (item.ttftMs || 0) + ' ms';
    $('metricTps').textContent = 'TPS: ' + (item.tps || 0) + ' tok/s';
    $('metricTokens').textContent = 'Tokens: ' + (item.tokens || 0);
};

window.clearHistory = () => { localStorage.removeItem(HISTORY_KEY); renderHistory(); };

function renderHistory() {
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    $('historyList').innerHTML = '';
    if (history.length === 0) { $('historyList').innerHTML = '<p style="color:#94a3b8">Nenhum histórico salvo.</p>'; return; }
    history.forEach((item, i) => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `<button class="quick-btn" onclick="loadHistoryItem(${i})">Carregar</button> <small>${new Date(item.timestamp).toLocaleTimeString()} • ${item.tps} tok/s</small><p><strong>Prompt:</strong> ${escapeHtml(item.prompt)}</p>`;
        $('historyList').appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    $('checkLmBtn').addEventListener('click', checkConnection);
    $('sendBtn').addEventListener('click', sendChat);
    $('clearBtn').addEventListener('click', () => { $('promptInput').value = ''; $('chatOutput').innerHTML = ''; $('metricTtft').textContent = 'TTFT: -'; $('metricTps').textContent = 'TPS: -'; $('metricTokens').textContent = 'Tokens: -'; $('metricTime').textContent = 'Tempo: -'; });
    $('calcForm').addEventListener('submit', (e) => { e.preventDefault(); calculateParams(); });
    $('convDec').addEventListener('input', () => window.convertNumbers());
    $('clearHistoryBtn').addEventListener('click', window.clearHistory);
    document.querySelectorAll('.quick-btn').forEach(btn => { if (btn.hasAttribute('data-prompt')) btn.addEventListener('click', () => { $('promptInput').value = btn.getAttribute('data-prompt'); }); });
    checkConnection();
    renderHistory();
});