const HISTORY_KEY = 'arqc_time7_history';
let loadedModel = 'qwen3.5-4b@q4_k_m';
let currentAbort = null;
let lastResponseText = '';
let chatMessages = [];
const $ = (id) => document.getElementById(id);
function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function appendChatMessage(role, label, text) {
    const box = $('chatOutput');
    const wrap = document.createElement('div');
    wrap.className = 'chat-msg chat-' + role;
    const head = document.createElement('strong');
    head.textContent = label;
    const body = document.createElement('div');
    body.className = 'chat-text';
    body.textContent = text;
    wrap.appendChild(head);
    wrap.appendChild(body);
    box.appendChild(wrap);
    box.scrollTop = box.scrollHeight;
    return body;
}
function setPhase(label, color) {
    const el = $('phaseStatus');
    if (!el) return;
    el.textContent = 'Fase: ' + label;
    el.style.color = color || '#38bdf8';
}

window.convertNumbers = (source = 'dec') => {
    let v = NaN;
    if (typeof source === 'number') {
        v = Math.trunc(source);
    } else if (source === 'bin') {
        const s = $('convBin').value.trim();
        if (/^[01]+$/.test(s)) v = parseInt(s, 2);
    } else if (source === 'hex') {
        const s = $('convHex').value.trim().replace(/^0x/i, '');
        if (/^[0-9a-fA-F]+$/.test(s)) v = parseInt(s, 16);
    } else {
        const s = $('convDec').value.trim();
        if (/^-?\d+$/.test(s)) v = parseInt(s, 10);
    }
    if (isNaN(v)) {
        if (source !== 'dec') $('convDec').value = '';
        if (source !== 'bin') $('convBin').value = '';
        if (source !== 'hex') $('convHex').value = '';
        return;
    }
    if (source !== 'dec') $('convDec').value = v;
    if (source !== 'bin') $('convBin').value = (v < 0 ? (v >>> 0) : v).toString(2);
    if (source !== 'hex') $('convHex').value = (v < 0 ? (v >>> 0) : v).toString(16).toUpperCase();
};

async function checkConnection() {
    const base = $('lmUrl').value.trim().replace(/\/+$/, '');
    const sel = $('modelSelect');
    try {
        const res = await fetch(base + '/v1/models');
        if (res.ok) {
            const j = await res.json();
            if (Array.isArray(j.data) && j.data.length > 0) {
                const prev = sel ? sel.value : loadedModel;
                if (sel) {
                    sel.innerHTML = '';
                    j.data.forEach(m => {
                        const opt = document.createElement('option');
                        opt.value = m.id;
                        opt.textContent = m.id;
                        sel.appendChild(opt);
                    });
                    const found = j.data.some(m => m.id === prev);
                    loadedModel = found ? prev : j.data[0].id;
                    sel.value = loadedModel;
                } else {
                    loadedModel = j.data[0].id;
                }
                $('lmStatus').textContent = 'Conectado (' + j.data.length + ' modelos)';
                $('lmStatus').style.color = '#22c55e';
                return;
            }
        }
        throw new Error('Erro API');
    } catch (e) {
        loadedModel = 'qwen3.5-4b@q4_k_m';
        if (sel) sel.innerHTML = `<option value="${loadedModel}">${loadedModel}</option>`;
        $('lmStatus').textContent = 'Desconectado';
        $('lmStatus').style.color = '#ef4444';
    }
}

function stopChat() {
    if (currentAbort) currentAbort.abort();
}

async function copyResponse() {
    if (!lastResponseText) return;
    try {
        await navigator.clipboard.writeText(lastResponseText);
        const btn = $('copyBtn');
        btn.textContent = 'Copiado!';
        setTimeout(() => { btn.textContent = 'Copiar Resposta'; }, 1500);
    } catch (e) {}
}

async function sendChat() {
    const prompt = $('promptInput').value.trim();
    if (!prompt || $('sendBtn').disabled) return;
    $('promptInput').value = '';
    $('sendBtn').disabled = true;
    $('stopBtn').disabled = false;
    currentAbort = new AbortController();
    lastResponseText = '';
    if ($('modelSelect')?.value) loadedModel = $('modelSelect').value;
    const base = $('lmUrl').value.trim().replace(/\/+$/, '');
    let fullResponse = '', totalTokens = 0, ttftMs = 0, firstTokenTime = 0, startTime = Date.now(), lastElapsedMs = 0, tps = '0';
    appendChatMessage('user', 'Você:', prompt);
    const respEl = appendChatMessage('assistant', loadedModel + ':', '⏳ Processando prompt (prefill)...');
    respEl.style.color = '#94a3b8';
    setPhase('Prefill', '#f59e0b');

    const processLine = (line) => {
        if (!line.startsWith('data:')) return;
        const raw = line.substring(5).trim();
        if (!raw || raw === '[DONE]') return;
        try {
            const data = JSON.parse(raw);
            const delta = data.choices?.[0]?.delta || {};
            const content = delta.content || delta.reasoning_content || '';
            if (content) {
                const now = Date.now();
                totalTokens++;
                if (firstTokenTime === 0) {
                    firstTokenTime = now;
                    ttftMs = now - startTime;
                    respEl.style.color = '#f1f5f9';
                    setPhase('Decode', '#22c55e');
                }
                fullResponse += content;
                lastResponseText = fullResponse;
                lastElapsedMs = Math.max(1, now - startTime);
                const genMs = totalTokens > 1 ? Math.max(1, now - firstTokenTime) : lastElapsedMs;
                tps = (totalTokens / (genMs / 1000)).toFixed(2);
                respEl.textContent = fullResponse;
                $('chatOutput').scrollTop = $('chatOutput').scrollHeight;
                $('metricTtft').textContent = 'TTFT: ' + ttftMs + ' ms';
                $('metricTps').textContent = 'TPS: ' + tps + ' tok/s';
                $('metricTokens').textContent = 'Tokens: ' + totalTokens;
                $('metricTime').textContent = 'Tempo: ' + (lastElapsedMs / 1000).toFixed(2) + ' s';
            }
        } catch (e) {}
    };

    try {
        const messages = [
            { role: 'system', content: 'Você é um consultor de Arquitetura de Computadores. Responda de forma clara e objetiva em português.' },
            ...chatMessages.slice(-12),
            { role: 'user', content: prompt }
        ];
        const res = await fetch(base + '/v1/chat/completions', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            signal: currentAbort.signal,
            body: JSON.stringify({ model: loadedModel, messages, stream: true, temperature: 0.4, max_tokens: 1024, reasoning_effort: 'none' })
        });
        if (!res.ok || !res.body) {
            let errMsg = 'Erro HTTP ' + res.status;
            try {
                const j = await res.json();
                if (j.error) errMsg = typeof j.error === 'string' ? j.error : (j.error.message || errMsg);
            } catch (e) {}
            throw new Error(errMsg);
        }
        const reader = res.body.getReader();
        const dec = new TextDecoder('utf-8');
        let buffer = '';
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += dec.decode(value, { stream: true });
            const lines = buffer.split(/\r?\n/);
            buffer = lines.pop() || '';
            for (const line of lines) processLine(line);
        }
        buffer += dec.decode();
        if (buffer.trim()) {
            for (const line of buffer.split(/\r?\n/)) processLine(line);
        }
        if (!fullResponse) throw new Error('Sem resposta do modelo');
        chatMessages.push({ role: 'user', content: prompt }, { role: 'assistant', content: fullResponse });
        if (chatMessages.length > 12) chatMessages = chatMessages.slice(-12);
        setPhase('Concluído', '#38bdf8');
    } catch (e) {
        if (e.name === 'AbortError') {
            setPhase('Interrompido', '#f59e0b');
            if (!fullResponse) {
                respEl.style.color = '#f59e0b';
                respEl.textContent = 'Geração interrompida.';
            } else {
                respEl.textContent = fullResponse + '\n[Geração interrompida]';
            }
            return;
        }
        setPhase('Erro', '#ef4444');
        respEl.style.color = '#ef4444';
        respEl.textContent = 'Erro: ' + e.message;
        return;
    } finally {
        currentAbort = null;
        $('sendBtn').disabled = false;
        $('stopBtn').disabled = true;
    }
    try {
        const prev = getHistory();
        prev.unshift({ timestamp: Date.now(), model: loadedModel, prompt, response: fullResponse, tps, ttftMs, tokens: totalTokens, timeS: (lastElapsedMs / 1000).toFixed(2) });
        localStorage.setItem(HISTORY_KEY, JSON.stringify(prev.slice(0, 50)));
    } catch (e) {}
    renderHistory();
}

function calculateParams() {
    const params = parseFloat($('calcParams').value);
    const quant = parseInt($('calcQuant').value, 10);
    const vram = parseFloat($('calcVram').value);
    const band = parseFloat($('calcBand').value);
    if (![params, quant, vram, band].every(n => Number.isFinite(n) && n > 0)) {
        $('calcResult').textContent = 'Informe valores numéricos maiores que zero.';
        return;
    }
    const sizeGB = params * (quant / 8) * 1.2;
    const tetoTps = (band / sizeGB).toFixed(1);
    const cabe = sizeGB <= vram ? 'Cabe na VRAM' : 'Estoura VRAM (offload PCIe/swap)';
    $('calcResult').textContent = `VRAM: ${vram} GB | Modelo: ${params}B @ ${quant}-bit | Tamanho: ${sizeGB.toFixed(2)} GB (${cabe}) | Teto TPS: ${tetoTps} tok/s`;
}

function getHistory() {
    try {
        const list = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
        return Array.isArray(list) ? list : [];
    } catch (e) {
        return [];
    }
}

window.loadHistoryItem = (i) => {
    const history = getHistory();
    const item = history[i];
    if (!item) return;
    lastResponseText = item.response || '';
    chatMessages = [
        { role: 'user', content: item.prompt || '' },
        { role: 'assistant', content: item.response || '' }
    ];
    $('chatOutput').innerHTML = '';
    appendChatMessage('user', 'Você:', item.prompt || '');
    appendChatMessage('assistant', (item.model || 'Modelo') + ':', item.response || '');
    $('metricTtft').textContent = 'TTFT: ' + (item.ttftMs || 0) + ' ms';
    $('metricTps').textContent = 'TPS: ' + (item.tps || 0) + ' tok/s';
    $('metricTokens').textContent = 'Tokens: ' + (item.tokens || 0);
    $('metricTime').textContent = 'Tempo: ' + (item.timeS ? item.timeS + ' s' : '-');
    setPhase('Histórico', '#94a3b8');
};

window.loadHistoryPrompt = (i) => {
    const item = getHistory()[i];
    if (!item) return;
    $('promptInput').value = item.prompt || '';
    $('promptInput').focus();
};

window.clearHistory = () => {
    if (!confirm('Limpar todo o histórico salvo?')) return;
    localStorage.removeItem(HISTORY_KEY);
    renderHistory();
};

function exportHistoryCsv() {
    const history = getHistory();
    if (history.length === 0) return;
    const csvCell = (v) => '"' + String(v ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ') + '"';
    const header = 'data_hora,modelo,ttft_ms,tps,tokens,tempo_s,prompt';
    const rows = history.map(it => [
        new Date(it.timestamp).toISOString(),
        it.model || 'desconhecido',
        it.ttftMs || 0,
        it.tps || 0,
        it.tokens || 0,
        it.timeS || '',
        it.prompt || ''
    ].map(csvCell).join(','));
    const blob = new Blob([header + '\n' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'arqc_historico.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

function renderHistory() {
    const history = getHistory();
    const summaryEl = $('modelSummary');
    $('historyList').innerHTML = '';
    if (summaryEl) summaryEl.innerHTML = '';
    if (history.length === 0) { $('historyList').innerHTML = '<p style="color:#94a3b8">Nenhum histórico salvo.</p>'; return; }

    if (summaryEl) {
        const stats = {};
        history.forEach(it => {
            const m = it.model || 'Padrão';
            if (!stats[m]) stats[m] = { count: 0, ttftSum: 0, tpsSum: 0 };
            stats[m].count++;
            stats[m].ttftSum += Number(it.ttftMs) || 0;
            stats[m].tpsSum += parseFloat(it.tps) || 0;
        });
        Object.entries(stats).forEach(([model, st]) => {
            const card = document.createElement('div');
            card.className = 'summary-card';
            const avgTtft = Math.round(st.ttftSum / st.count);
            const avgTps = (st.tpsSum / st.count).toFixed(2);
            card.innerHTML = `<strong>${escapeHtml(model)}</strong><small>${st.count} teste(s) • TTFT médio: ${avgTtft} ms • Média: ${avgTps} tok/s</small>`;
            summaryEl.appendChild(card);
        });
    }

    const validTtfts = history.map(it => Number(it.ttftMs)).filter(n => n > 0);
    const validTps = history.map(it => parseFloat(it.tps)).filter(n => n > 0);
    const bestTtft = validTtfts.length > 1 ? Math.min(...validTtfts) : null;
    const bestTps = validTps.length > 1 ? Math.max(...validTps) : null;

    history.forEach((item, i) => {
        const div = document.createElement('div');
        div.className = 'history-item';
        const isBestTtft = bestTtft !== null && Number(item.ttftMs) === bestTtft;
        const isBestTps = bestTps !== null && parseFloat(item.tps) === bestTps;
        const badges = (isBestTtft ? ' <span class="best-badge">Menor TTFT</span>' : '') + (isBestTps ? ' <span class="best-badge">Maior TPS</span>' : '');
        const modelLabel = escapeHtml(item.model || 'Padrão');
        div.innerHTML = `<div class="history-top"><button class="quick-btn" onclick="loadHistoryItem(${i})">Ver resposta</button> <button class="quick-btn" onclick="loadHistoryPrompt(${i})">Carregar entrada</button> <small>${new Date(item.timestamp).toLocaleTimeString()} • ${modelLabel} • TTFT: ${item.ttftMs || 0} ms • ${item.tps} tok/s</small>${badges}</div><p><strong>Prompt:</strong> ${escapeHtml(item.prompt)}</p>`;
        $('historyList').appendChild(div);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    $('checkLmBtn').addEventListener('click', checkConnection);
    $('modelSelect').addEventListener('change', (e) => { loadedModel = e.target.value; });
    $('sendBtn').addEventListener('click', sendChat);
    $('stopBtn').addEventListener('click', stopChat);
    $('copyBtn').addEventListener('click', copyResponse);
    $('promptInput').addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            sendChat();
        }
    });
    $('clearBtn').addEventListener('click', () => {
        stopChat();
        lastResponseText = '';
        chatMessages = [];
        $('promptInput').value = '';
        $('chatOutput').innerHTML = '';
        $('metricTtft').textContent = 'TTFT: -';
        $('metricTps').textContent = 'TPS: -';
        $('metricTokens').textContent = 'Tokens: -';
        $('metricTime').textContent = 'Tempo: -';
        setPhase('Pronto', '#38bdf8');
    });
    $('calcForm').addEventListener('submit', (e) => { e.preventDefault(); calculateParams(); });
    $('convDec').addEventListener('input', () => window.convertNumbers('dec'));
    $('convBin').addEventListener('input', () => window.convertNumbers('bin'));
    $('convHex').addEventListener('input', () => window.convertNumbers('hex'));
    $('exportCsvBtn').addEventListener('click', exportHistoryCsv);
    $('clearHistoryBtn').addEventListener('click', window.clearHistory);
    document.querySelectorAll('.quick-btn').forEach(btn => { if (btn.hasAttribute('data-prompt')) btn.addEventListener('click', () => { $('promptInput').value = btn.getAttribute('data-prompt'); }); });
    checkConnection();
    renderHistory();
});