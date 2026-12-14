# Prompts Utilizados, Erros Corrigidos e Consumo de Hardware — Time 7

- **Disciplina:** Arquitetura de Computadores — 2º Período — BSI 2026.2 (IFAL Campus Maceió)
- **Data das medições:** 13/12/2026
- **Modelo local (LM Studio):** `qwen3.5-4b@q4_k_m`
- **Equipamento:** NVIDIA GeForce RTX 3050 6GB Laptop GPU (6144 MiB VRAM) | 13th Gen Intel(R) Core(TM) i5-13450HX (16 threads) | 23.69 GB RAM
- **Construção:** 100% do código da aplicação (`servidor_local.js`, `index.html`, `style.css`, `telemetry.css`, `app.js` e `telemetry.js`) foi escrito e corrigido pelo próprio Qwen 3.5 4B ao longo de **29 prompts**.

## Médias Gerais e Picos de Consumo (Todos os 29 Prompts)

| Métrica | Média Geral | Pico Máximo Registrado |
|---|---|---|
| **Velocidade de geração** | **46.62 tok/s** | 47.5 tok/s |
| **Tempo até o 1º token (TTFT)** | **874.62 ms** | 1705.0 ms |
| **Uso da GPU (RTX 3050)** | **89.64%** | **100.0%** |
| **VRAM ocupada** | **4211.76 MiB** | **4276.0 / 6144 MiB (69.6%)** |
| **Temperatura da GPU** | **71.81 °C** | **78.0 °C** (repouso: ~44 °C) |
| **Potência da GPU** | — | **89.8 W** |
| **Uso da CPU (16 threads)** | **34.28%** | **62.1%** |
| **Uso de Memória RAM** | **83.87%** | **21.8 / 23.69 GB (91.9%)** |
| **Total acumulado** | **55807 tokens** gerados | **1225.3 s** de inferência total |

## Tabela Resumida por Prompt (Pronta para Slides)

| Prompt | Tipo | Arquivo | TTFT | Tempo | tok/s | GPU Méd/Pico | VRAM | Temp Méd/Pico | CPU Méd/Pico | RAM Pico |
|---|---|---|---|---|---|---|---|---|---|---|
| **Prompt 1** | Criação inicial | `index.html` | 1099 ms | 89.2 s | **46.49** | 91.3% / 95% | 4276 MiB (69.6%) | 71.5 / 75 °C | 29% / 51.3% | 16.8 GB (70.9%) |
| **Prompt 2** | Correção de erro | `index.html` | 855 ms | 48.1 s | **47.02** | 92% / 100% | 4276 MiB (69.6%) | 72.4 / 75 °C | 29.1% / 45.1% | 17.1 GB (72%) |
| **Prompt 3** | Criação inicial | `style.css` | 694 ms | 56.5 s | **47.12** | 92.7% / 100% | 4276 MiB (69.6%) | 73.3 / 76 °C | 28.5% / 41.1% | 17.3 GB (73%) |
| **Prompt 4** | Criação inicial | `app.js` | 829 ms | 85.3 s | **46.55** | 91.6% / 95% | 4276 MiB (69.6%) | 73.9 / 76 °C | 27.5% / 38.5% | 17.6 GB (74.3%) |
| **Prompt 5** | Correção de erro | `app.js` | 653 ms | 87.9 s | **46.44** | 91.6% / 95% | 4276 MiB (69.6%) | 73.9 / 77 °C | 32.3% / 44.3% | 18.2 GB (76.7%) |
| **Prompt 6** | Correção de erro | `app.js` | 931 ms | 89.3 s | **46.36** | 91.4% / 95% | 4276 MiB (69.6%) | 74.2 / 77 °C | 34.8% / 61% | 19 GB (80.3%) |
| **Prompt 7** | Criação inicial (falhou por modo thinking) | `servidor_local.js` | 559 ms | 88.7 s | **46.49** | 92.2% / 95% | 4195 MiB (68.3%) | 73.3 / 76 °C | 32.6% / 41.5% | 20.5 GB (86.4%) |
| **Prompt 8** | Correção de erro | `servidor_local.js` | 666 ms | 13.9 s | **47.2** | 89.6% / 100% | 4195 MiB (68.3%) | 66.1 / 70 °C | 35.9% / 48.1% | 20.3 GB (85.5%) |
| **Prompt 9** | Correção de erro | `servidor_local.js` | 734 ms | 9.1 s | **47.05** | 88% / 93% | 4195 MiB (68.3%) | 67.7 / 70 °C | 37.2% / 47.7% | 20.3 GB (85.8%) |
| **Prompt 10** | Correção de erro | `servidor_local.js` | 726 ms | 12.1 s | **47.48** | 90.8% / 100% | 4195 MiB (68.3%) | 67.6 / 71 °C | 35.9% / 50% | 20.2 GB (85.4%) |
| **Prompt 11** | Correção de erro | `servidor_local.js` | 717 ms | 11.8 s | **47.16** | 83.2% / 94% | 4195 MiB (68.3%) | 68 / 71 °C | 35% / 44.5% | 20.3 GB (85.9%) |
| **Prompt 12** | Atualização / Integração | `index.html` | 1042 ms | 32.1 s | **46.88** | 88.1% / 95% | 4195 MiB (68.3%) | 70.4 / 74 °C | 35% / 51.8% | 20.1 GB (85.1%) |
| **Prompt 13** | Refinamento visual | `style.css` | 503 ms | 55.3 s | **46.87** | 91% / 95% | 4195 MiB (68.3%) | 74.9 / 76 °C | 34.3% / 48.5% | 20.2 GB (85.3%) |
| **Prompt 14** | Atualização / Correção | `app.js` | 731 ms | 89.7 s | **46.03** | 91.4% / 95% | 4195 MiB (68.3%) | 76.5 / 78 °C | 35% / 54.7% | 20.4 GB (86%) |
| **Prompt 15** | Correção de erro | `app.js` | 951 ms | 39.0 s | **46.8** | 90.7% / 95% | 4195 MiB (68.3%) | 71.2 / 75 °C | 35.1% / 59.1% | 20.4 GB (86.3%) |
| **Prompt 16** | Correção de erro | `app.js` | 1705 ms | 48.9 s | **46.24** | 90.8% / 100% | 4195 MiB (68.3%) | 72.1 / 75 °C | 34.8% / 57.8% | 20.7 GB (87.4%) |
| **Prompt 17** | Correção de erro | `app.js` | 1512 ms | 44.8 s | **46.03** | 90.5% / 100% | 4195 MiB (68.3%) | 72 / 75 °C | 34.6% / 62.1% | 20.6 GB (86.9%) |
| **Prompt 18** | Correção de erro | `servidor_local.js` | 856 ms | 13.4 s | **47.36** | 86.6% / 94% | 4195 MiB (68.3%) | 66.9 / 70 °C | 35.6% / 53.2% | 21.2 GB (89.5%) |
| **Prompt 19** | Nova funcionalidade | `servidor_local.js` | 1002 ms | 31.3 s | **46.66** | 90.6% / 100% | 4195 MiB (68.3%) | 70.1 / 74 °C | 34.4% / 55.8% | 19.7 GB (83.1%) |
| **Prompt 20** | Correção de erro | `servidor_local.js` | 647 ms | 30.3 s | **46.55** | 90% / 95% | 4195 MiB (68.3%) | 70 / 74 °C | 35.4% / 43.9% | 19.9 GB (84.2%) |
| **Prompt 21** | Nova funcionalidade | `index.html` | 746 ms | 65.7 s | **46.19** | 91.3% / 95% | 4195 MiB (68.3%) | 74.7 / 76 °C | 35% / 51% | 20.1 GB (85%) |
| **Prompt 22** | Nova funcionalidade | `telemetry.css` | 474 ms | 9.9 s | **46.77** | 83.4% / 94% | 4195 MiB (68.3%) | 74.7 / 75 °C | 36.1% / 51% | 20.4 GB (86.1%) |
| **Prompt 23** | Nova funcionalidade | `telemetry.js` | 584 ms | 17.5 s | **46.45** | 91% / 95% | 4195 MiB (68.3%) | 74.7 / 75 °C | 36.1% / 48.7% | 20.6 GB (87.1%) |
| **Prompt 24** | Correção de erro | `servidor_local.js` | 1154 ms | 27.6 s | **46.41** | 88.3% / 95% | 4195 MiB (68.3%) | 69.1 / 74 °C | 35.7% / 48.4% | 20.8 GB (87.8%) |
| **Prompt 25** | Correção de erro | `index.html` | 1393 ms | 43.6 s | **46.12** | 91% / 100% | 4195 MiB (68.3%) | 74.6 / 76 °C | 34.9% / 53.8% | 21.1 GB (88.9%) |
| **Prompt 26** | Correção de erro | `telemetry.css` | 463 ms | 10.0 s | **46.5** | 83.9% / 93% | 4195 MiB (68.3%) | 74.6 / 75 °C | 37% / 47.8% | 21.4 GB (90.1%) |
| **Prompt 27** | Correção de erro | `telemetry.js` | 675 ms | 17.5 s | **46.51** | 89.1% / 95% | 4195 MiB (68.3%) | 74.8 / 76 °C | 36.5% / 57.4% | 21.5 GB (90.6%) |
| **Prompt 28** | Correção de erro | `servidor_local.js` | 1172 ms | 28.9 s | **46.36** | 87.7% / 95% | 4195 MiB (68.3%) | 69.5 / 74 °C | 34.8% / 50.7% | 21.1 GB (89%) |
| **Prompt 29** | Correção de erro | `servidor_local.js` | 1291 ms | 28.0 s | **46.01** | 89.7% / 100% | 4195 MiB (68.3%) | 69.8 / 74 °C | 36% / 52.7% | 21.8 GB (91.9%) |

---

## Detalhamento de Cada Prompt (Motivo, Erros Corrigidos e Consumo Real)

### Prompt 1 — Estrutura inicial do site (index.html)
- **Tipo:** Criação inicial | **Arquivo gerado:** `app/index.html` | **Horário:** 21:08:03
- **Para que serviu:** Primeiro prompt para o Qwen 3.5 4B criar a estrutura HTML5 offline do Consultor & Simulador de ARQC com todas as seções (chat, calculadora de VRAM/banda, conversor binário/hex e histórico).
- **Consumo real neste prompt:** GPU **91.3%** média (**95%** pico) | VRAM **4276 MiB (69.6%)** | Temp GPU **71.5 °C** média (**75 °C** pico, **89.7 W**) | CPU **29%** média (**51.3%** pico) | RAM **16.8 GB (70.9%)** | Desempenho: **46.49 tok/s**, TTFT **1099 ms**, **4096 tokens** em **89.2 s**.
- **Prompt enviado ao Qwen:**
```text
Crie o arquivo index.html completo em português para a aplicação 'Consultor & Simulador Offline de ARQC — Time 7 (IFAL BSI 2026.2)'.

Regras obrigatórias:
- Importe apenas './style.css' no <head> e './app.js' no final do <body>.
- Zero links ou fontes externas.
- Use exatamente estes IDs para que o JavaScript funcione:
  1. Header: título da aplicação, badge '✈ 100% Offline (Modo Avião)', status do LM Studio (id='lmStatus'), input de URL do LM Studio (id='lmUrl', value='http://127.0.0.1:1234') e botão testar conexão (id='checkLmBtn').
  2. Seção 1 (Consultor Offline de ARQC): 3 botões de perguntas rápidas com class='quick-btn' e atributo data-prompt (1: GPU vs CPU em LLMs locais; 2: Caminho dos dados Disco->RAM->PCIe->VRAM->GPU; 3: Estouro de VRAM e Swap), textarea id='promptInput', botão id='sendBtn' ('Enviar para Qwen Local'), botão id='clearBtn' ('Limpar'), div de respostas id='chatOutput', e 4 indicadores de métricas: id='metricTtft', id='metricTps', id='metricTokens', id='metricTime'.
  3. Seção 2 (Calculadora de Hardware & VRAM - ARQC): input number id='calcParams' (value='4', step='0.1'), select id='calcQuant' (opções: 4, 8, 16 bits), input number id='calcVram' (value='6', step='1'), input number id='calcBand' (value='192', step='1'), botão id='calcBtn' ('Calcular Desempenho') e div id='calcResult'.
  4. Seção 3 (Conversor Binário / Decimal / Hexadecimal): inputs id='convDec', id='convBin', id='convHex'.
  5. Seção 4 (Histórico de Prompts e Requisitos ARQC): div id='historyList', botão id='clearHistoryBtn', e um cartão listando os 3 requisitos da apresentação (1: Modo Avião; 2: Justificativa Qwen 3.5 4B + RTX 3050 6GB; 3: Limitações do que a aplicação NÃO faz bem).
```

### Prompt 2 — Refazer index.html sem CSS embutido
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/index.html` | **Horário:** 21:09:27
- **Para que serviu:** Gerar o index.html completo até </html> referenciando style.css e app.js externamente.
- **Problema encontrado e corrigido:** No Prompt 1, o Qwen colocou todo o CSS dentro de <style> no próprio HTML e estourou o limite de 4096 tokens na linha 356, cortando o arquivo antes do fim. Este prompt foi feito para resolver isso proibindo <style> embutido.
- **Consumo real neste prompt:** GPU **92%** média (**100%** pico) | VRAM **4276 MiB (69.6%)** | Temp GPU **72.4 °C** média (**75 °C** pico, **89.5 W**) | CPU **29.1%** média (**45.1%** pico) | RAM **17.1 GB (72%)** | Desempenho: **47.02 tok/s**, TTFT **855 ms**, **2223 tokens** em **48.1 s**.
- **Prompt enviado ao Qwen:**
```text
Gere o arquivo index.html completo e enxuto (SEM <style> embutido, apenas <link rel="stylesheet" href="./style.css"> e <script src="./app.js"></script>) em português para 'Consultor & Simulador Offline de ARQC — Time 7 (IFAL BSI 2026.2)'.

Inclua exatamente estes IDs:
- Header: título, badge '✈ 100% Offline (Modo Avião)', input id='lmUrl' value='http://127.0.0.1:1234', button id='checkLmBtn', span id='lmStatus'.
- Seção 1 (Consultor Offline ARQC): 3 botões class='quick-btn' com data-prompt (1: GPU vs CPU em LLMs locais; 2: Caminho dos dados Disco->RAM->PCIe->VRAM->GPU; 3: Estouro de VRAM e Swap), textarea id='promptInput', button id='sendBtn', button id='clearBtn', div id='chatOutput', spans id='metricTtft', id='metricTps', id='metricTokens', id='metricTime'.
- Seção 2 (Calculadora Hardware & VRAM): input number id='calcParams' value='4' step='0.1', select id='calcQuant' (4, 8, 16), input number id='calcVram' value='6', input number id='calcBand' value='192', button id='calcBtn', div id='calcResult'.
- Seção 3 (Conversor Binário/Decimal/Hex): inputs id='convDec', id='convBin', id='convHex'.
- Seção 4 (Histórico e Requisitos): div id='historyList', button id='clearHistoryBtn', e lista dos 3 requisitos (Modo Avião; Justificativa Qwen 3.5 4B + RTX 3050 6GB; Limitações da aplicação).
```

### Prompt 3 — Estilização em tema escuro offline (style.css)
- **Tipo:** Criação inicial | **Arquivo gerado:** `app/style.css` | **Horário:** 21:10:50
- **Para que serviu:** Criar o arquivo style.css completo em tema escuro moderno e responsivo, 100% offline (sem fontes ou CDNs externas).
- **Consumo real neste prompt:** GPU **92.7%** média (**100%** pico) | VRAM **4276 MiB (69.6%)** | Temp GPU **73.3 °C** média (**76 °C** pico, **89.8 W**) | CPU **28.5%** média (**41.1%** pico) | RAM **17.3 GB (73%)** | Desempenho: **47.12 tok/s**, TTFT **694 ms**, **2628 tokens** em **56.5 s**.
- **Prompt enviado ao Qwen:**
```text
Crie o arquivo style.css completo em tema escuro moderno (dark mode azul-escuro #0b1120, cartões #111827, bordas #334155, destaque ciano #38bdf8, verde #22c55e, vermelho #ef4444) e responsivo para o index.html com estas classes e IDs exatos:
- #main-header, .badge-container, .status-badge, .badge-offline, .lm-connection, #lmUrl, #checkLmBtn
- main.container, section.card
- .quick-actions, .quick-btn, #promptInput, .chat-controls, #sendBtn, #clearBtn, #chatOutput.chat-container, .metrics-row (#metricTtft, #metricTps, #metricTokens, #metricTime)
- #calcForm, .row, .col, #calcBtn, #calcResult
- .converter-grid (#convDec, #convBin, #convHex)
- #historyList, #clearHistoryBtn, .requirements-list, footer.
Use tipografia do sistema ('Segoe UI', system-ui, sans-serif).
```

### Prompt 4 — Primeira versão da lógica JavaScript (app.js)
- **Tipo:** Criação inicial | **Arquivo gerado:** `app/app.js` | **Horário:** 21:12:50
- **Para que serviu:** Gerar o app.js com conexão ao LM Studio, envio de prompts em streaming, cálculo de TTFT/tokens/s, calculadora de VRAM/banda, conversor binário/hex e histórico no localStorage.
- **Consumo real neste prompt:** GPU **91.6%** média (**95%** pico) | VRAM **4276 MiB (69.6%)** | Temp GPU **73.9 °C** média (**76 °C** pico, **89.7 W**) | CPU **27.5%** média (**38.5%** pico) | RAM **17.6 GB (74.3%)** | Desempenho: **46.55 tok/s**, TTFT **829 ms**, **3932 tokens** em **85.3 s**.
- **Prompt enviado ao Qwen:**
```text
Crie o arquivo app.js completo em JavaScript puro para o index.html com estes requisitos exatos:
1. Conexão com LM Studio: botão #checkLmBtn faz GET em `${lmUrl}/v1/models` e atualiza #lmStatus ('Conectado (N modelos)' em verde ou 'Desconectado' em vermelho). Execute também ao carregar a página.
2. Botões rápidos (.quick-btn que tenham data-prompt): ao clicar, preenchem #promptInput com data-prompt.
3. Consultor Offline (#sendBtn): envia POST para `${lmUrl}/v1/chat/completions` com stream: true, messages (system prompt curto de ARQC + user prompt), temperature: 0.4, max_tokens: 512. Faz streaming da resposta em tempo real dentro de #chatOutput, calcula e exibe: #metricTtft (ms até 1º token), #metricTps (tokens/s), #metricTokens (total de tokens/chunks) e #metricTime (segundos). Salva o prompt, resposta e métricas no localStorage (chave 'arqc_time7_history') e atualiza #historyList. Botão #clearBtn limpa #promptInput e #chatOutput.
4. Calculadora Hardware & VRAM (#calcForm submit com e.preventDefault() e #calcBtn): lê #calcParams (bilhões), #calcQuant (4, 8 ou 16 bits), #calcVram (GB), #calcBand (GB/s). Calcula tamanho estimado em GB = (params * (quant / 8) * 1.2), verifica se cabe na VRAM (folga, no limite ou estoura VRAM causando offload PCIe/swap) e calcula teto teórico de tokens/s = (band / tamanhoGB). Exibe tudo formatado em #calcResult.
5. Conversor Binário/Decimal/Hex: função global window.convertNumbers() e evento 'input' em #convDec que converte o inteiro para binário (#convBin) e hexadecimal maiúsculo (#convHex).
6. Histórico (#historyList e #clearHistoryBtn): renderiza os prompts salvos no localStorage (com data/hora, prompt, tok/s e clique para recarregar no #chatOutput) e permite limpar com #clearHistoryBtn.
```

### Prompt 5 — Correção de 6 bugs iniciais no app.js
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/app.js` | **Horário:** 21:15:03
- **Para que serviu:** Corrigir os erros funcionais detectados ao testar o app.js do Prompt 4.
- **Problema encontrado e corrigido:** O app.js do Prompt 4 veio com 6 bugs: (1) limpava o campo de prompt antes de ler o texto; (2) lia d.length em vez de d.data.length em /v1/models; (3) usava URL fixa em vez do input #lmUrl; (4) colocou o modelo fixo como "llama-3.2b"; (5) usou .textContent em vez de .value nos inputs do conversor; (6) multiplicou o teto de tokens/s por 1000 e deixou historyKey fora de escopo. Este prompt pediu ao Qwen para corrigir os 6 problemas.
- **Consumo real neste prompt:** GPU **91.6%** média (**95%** pico) | VRAM **4276 MiB (69.6%)** | Temp GPU **73.9 °C** média (**77 °C** pico, **89.8 W**) | CPU **32.3%** média (**44.3%** pico) | RAM **18.2 GB (76.7%)** | Desempenho: **46.44 tok/s**, TTFT **653 ms**, **4050 tokens** em **87.9 s**.
- **Prompt enviado ao Qwen:**
```text
Reescreva o arquivo app.js completo corrigindo estes 6 bugs encontrados nos testes:
1. No clique de #sendBtn: NÃO limpe promptInput.value antes de chamar sendChat()! Leia promptInput.value primeiro dentro de sendChat() e só limpe depois.
2. Em checkConnection(): leia a URL dinamicamente de document.getElementById('lmUrl').value.trim(). O endpoint /v1/models do LM Studio retorna { data: [...] }, então conte (json.data ? json.data.length : 0) modelos e guarde o primeiro model id (ou 'qwen3.5-4b@q4_k_m' como fallback) numa variável loadedModel.
3. No POST /v1/chat/completions: use a URL dinâmica de #lmUrl e o modelo loadedModel (não 'llama-3.2b'). Em cada chunk SSE, suporte delta.content e delta.reasoning_content, ignore '[DONE]', e atualize #chatOutput de forma limpa (criando um <div class='msg-assistant'> para a resposta). Depois que terminar, salve no localStorage (chave 'arqc_time7_history') o prompt, a resposta e o tps calculado, e chame renderHistory().
4. Na Calculadora (#calcForm): o teto teórico é (bandGBs / sizeInGB).toFixed(1) tok/s (NÃO multiplique por 1000!).
5. Em window.convertNumbers(): se chamada sem parâmetro (pelo botão onclick='convertNumbers()'), leia parseInt(document.getElementById('convDec').value, 10). Atualize .value (NÃO .textContent) dos inputs #convBin e #convHex.
6. Em #clearHistoryBtn: defina const HISTORY_KEY = 'arqc_time7_history' no escopo de DOMContentLoaded para não dar ReferenceError ao limpar o histórico. E nos botões .quick-btn: só preencha #promptInput se btn.hasAttribute('data-prompt') (para não conflitar com o botão Converter Agora).
```

### Prompt 6 — Restaurar fetch POST real e IDs exatos no app.js
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/app.js` | **Horário:** 21:17:05
- **Para que serviu:** Gerar o app.js completo usando fetch POST real com getReader() e exatamente os IDs do index.html.
- **Problema encontrado e corrigido:** No Prompt 5, ao reescrever o arquivo sem ver o código anterior, o Qwen substituiu o fetch POST por um EventSource simulado e renomeou os IDs da calculadora (#calcBand/#calcParams viraram #bandGBs/#sizeInGB). Este prompt foi enviado para resolver isso proibindo simulação e listando todos os IDs exatos.
- **Consumo real neste prompt:** GPU **91.4%** média (**95%** pico) | VRAM **4276 MiB (69.6%)** | Temp GPU **74.2 °C** média (**77 °C** pico, **89.6 W**) | CPU **34.8%** média (**61%** pico) | RAM **19 GB (80.3%)** | Desempenho: **46.36 tok/s**, TTFT **931 ms**, **4096 tokens** em **89.3 s**.
- **Prompt enviado ao Qwen:**
```text
Gere o arquivo app.js completo em JavaScript puro compatível 100% com estes IDs exatos do index.html:
- #lmUrl, #checkLmBtn, #lmStatus
- .quick-btn (com atributo data-prompt), #promptInput, #sendBtn, #clearBtn, #chatOutput, #metricTtft, #metricTps, #metricTokens, #metricTime
- #calcForm, #calcParams, #calcQuant, #calcVram, #calcBand, #calcBtn, #calcResult
- #convDec, #convBin, #convHex (inputs)
- #historyList, #clearHistoryBtn

Comportamento obrigatório:
1. window.convertNumbers = function(decVal) global: se decVal for undefined, lê parseInt(document.getElementById('convDec').value, 10). Atualiza #convBin.value e #convHex.value (maiúsculo). Também ligue no evento 'input' de #convDec.
2. Dentro de DOMContentLoaded:
   - const HISTORY_KEY = 'arqc_time7_history'; let loadedModel = 'qwen3.5-4b@q4_k_m';
   - checkConnection(): faz fetch(lmUrl.value.trim() + '/v1/models'). Se ok, lê json.data, define loadedModel = json.data[0]?.id || 'qwen3.5-4b@q4_k_m' e escreve em #lmStatus 'Conectado (' + json.data.length + ' modelos)' em verde (#22c55e); senão 'Desconectado' em vermelho (#ef4444). Chame no clique de #checkLmBtn e no load.
   - sendChat(): lê promptInput.value.trim() ANTES de limpar. Faz fetch(lmUrl.value.trim() + '/v1/chat/completions', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ model: loadedModel, messages: [{role:'system', content:'Você é um consultor de Arquitetura de Computadores. Responda de forma objetiva em português.'}, {role:'user', content: prompt}], stream: true, temperature: 0.4, max_tokens: 512 }) }). Lê o stream SSE com response.body.getReader() e TextDecoder, acumula delta.content (ignorando '[DONE]'), mostra em tempo real em #chatOutput, calcula TTFT (ms), total de tokens/chunks, tempo total (s) e tok/s, atualiza #metricTtft, #metricTps, #metricTokens e #metricTime, salva no localStorage (HISTORY_KEY) com {timestamp, prompt, response, tps} e chama renderHistory().
   - #clearBtn limpa #promptInput e #chatOutput.
   - #calcForm submit (e.preventDefault()): calcula sizeGB = params * (quant / 8) * 1.2; verifica se sizeGB <= vram; calcula tetoTps = (band / sizeGB).toFixed(1); mostra em #calcResult.
   - renderHistory() renderiza os itens de HISTORY_KEY dentro de #historyList (com clique para exibir no #chatOutput) e #clearHistoryBtn limpa HISTORY_KEY e chama renderHistory().
```

### Prompt 7 — Criar servidor_local.js (bloqueado por loop no modo thinking)
- **Tipo:** Criação inicial (falhou por modo thinking) | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 21:36:09
- **Para que serviu:** Criar um servidor Node.js local com proxy /v1/* para evitar erro de CORS (NetworkError) quando o navegador abre o site offline.
- **Problema encontrado e corrigido:** Ao abrir o index.html direto no navegador deu erro de CORS. Porém, neste Prompt 7, com o modo thinking do Qwen 3.5 ligado, o modelo gastou todos os 4096 tokens apenas raciocinando e devolveu 0 bytes de código — comprovando na prática o impacto do modo thinking citado na disciplina.
- **Consumo real neste prompt:** GPU **92.2%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **73.3 °C** média (**76 °C** pico, **89.6 W**) | CPU **32.6%** média (**41.5%** pico) | RAM **20.5 GB (86.4%)** | Desempenho: **46.49 tok/s**, TTFT **559 ms**, **4096 tokens** em **88.7 s**.
- **Prompt enviado ao Qwen:**
```text
Crie o arquivo servidor_local.js em Node.js puro (CommonJS com require) usando apenas http, fs e path.

Requisitos obrigatórios:
1. Escute em '127.0.0.1' na porta 3007.
2. Para qualquer requisição cujo req.url comece com '/v1/': faça proxy usando http.request para hostname '127.0.0.1', porta 1234, mesmo path e method, repassando req.headers (com host: '127.0.0.1:1234'). Repasse statusCode e headers da resposta adicionando 'Access-Control-Allow-Origin': '*', faça proxyRes.pipe(res) e req.pipe(proxyReq). No evento 'error' do proxyReq, responda 502 JSON.
3. Para demais requisições GET: sirva arquivos estáticos da pasta __dirname ('/' vira '/index.html') com Content-Type correto para .html, .css, .js e .json (UTF-8). Se não existir ou tentar sair de __dirname, retorne 404.
4. Ao iniciar, imprima no console: 'Servidor ARQC Time 7 rodando em http://127.0.0.1:3007'.
```

### Prompt 8 — Gerar servidor_local.js com modo thinking desligado
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 21:42:07
- **Para que serviu:** Repetir a geração do servidor_local.js desativando o modo thinking (reasoning_effort: "none").
- **Problema encontrado e corrigido:** Deu problema no Prompt 7 porque o modo thinking consumiu todo o limite de tokens sem gerar código. Com reasoning_effort: "none", o Qwen gerou o servidor completo em apenas 13,8 segundos.
- **Consumo real neste prompt:** GPU **89.6%** média (**100%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **66.1 °C** média (**70 °C** pico, **88 W**) | CPU **35.9%** média (**48.1%** pico) | RAM **20.3 GB (85.5%)** | Desempenho: **47.2 tok/s**, TTFT **666 ms**, **624 tokens** em **13.9 s**.
- **Prompt enviado ao Qwen:**
```text
Crie o arquivo servidor_local.js em Node.js puro (CommonJS com require) usando apenas http, fs e path.

Requisitos obrigatórios:
1. Escute em '127.0.0.1' na porta 3007.
2. Para qualquer requisição cujo req.url comece com '/v1/': faça proxy usando http.request para hostname '127.0.0.1', porta 1234, mesmo path e method, repassando req.headers (com host: '127.0.0.1:1234'). Repasse statusCode e headers da resposta adicionando 'Access-Control-Allow-Origin': '*', faça proxyRes.pipe(res) e req.pipe(proxyReq). No evento 'error' do proxyReq, responda 502 JSON.
3. Para demais requisições GET: sirva arquivos estáticos da pasta __dirname ('/' vira '/index.html') com Content-Type correto para .html, .css, .js e .json (UTF-8). Se não existir ou tentar sair de __dirname, retorne 404.
4. Ao iniciar, imprima no console: 'Servidor ARQC Time 7 rodando em http://127.0.0.1:3007'.
```

### Prompt 9 — Servir rota "/" como index.html com UTF-8
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 21:42:59
- **Para que serviu:** Fazer o servidor abrir index.html na raiz "/" e enviar charset UTF-8 nos headers.
- **Problema encontrado e corrigido:** O servidor do Prompt 8 fazia path.join(__dirname, "") quando a URL era "/", apontando para a pasta em vez do arquivo e devolvendo 404 Not Found, além de não incluir charset=utf-8 nos acentos em português. Este prompt foi enviado para corrigir esses dois pontos.
- **Consumo real neste prompt:** GPU **88%** média (**93%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **67.7 °C** média (**70 °C** pico, **88.2 W**) | CPU **37.2%** média (**47.7%** pico) | RAM **20.3 GB (85.8%)** | Desempenho: **47.05 tok/s**, TTFT **734 ms**, **395 tokens** em **9.1 s**.
- **Prompt enviado ao Qwen:**
```text
Corrija 3 pequenos detalhes neste servidor_local.js mantendo todo o resto igual:
1. Quando req.url for '/' (ou '/?...' removendo query string com .split('?')[0]), mapeie para 'index.html' (senão path.join(__dirname, '') aponta para a pasta e dá 404!).
2. Verifique segurança: se !filePath.startsWith(__dirname), retorne 404.
3. Adicione '; charset=utf-8' em text/html, text/css, application/javascript e application/json.

Código atual:
const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    const urlPath = req.url;
    if (urlPath.startsWith('/v1/')) {
        const targetUrl = 'http://127.0.0.1:1234' + urlPath;
        const proxyReq = http.request(targetUrl, {
            method: req.method,
            headers: { ...req.headers, host: '127.0.0.1:1234' }
        });
        proxyReq.on('response', (proxyRes) => {
            res.writeHead(proxyRes.statusCode, { ...proxyRes.headers, 'Access-Control-Allow-Origin': '*' });
            proxyRes.pipe(res);
        });
        proxyReq.on('error', () => {
            res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ error: 'Proxy Error' }));
        });
        req.pipe(proxyReq);
    } else if (req.method === 'GET') {
        const filePath = path.join(__dirname, urlPath.replace(/^\//, ''));
        fs.stat(filePath, (err, stats) => {
            if (err || !stats.isFile()) { res.writeHead(404); res.end('Not Found'); return; }
            const ext = path.extname(filePath).toLowerCase();
            const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json' };
            res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
            fs.createReadStream(filePath).pipe(res);
        });
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});
server.listen(3007, '127.0.0.1', () => console.log('Servidor ARQC Time 7 rodando em http://127.0.0.1:3007'));
```

### Prompt 10 — Restaurar bloco do proxy /v1/* junto aos estáticos
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 21:43:52
- **Para que serviu:** Manter tanto o proxy /v1/* quanto o servidor de arquivos estáticos funcionando no mesmo arquivo.
- **Problema encontrado e corrigido:** Ao ajustar o if/else no Prompt 9, o Qwen acabou removendo o bloco inteiro do proxy /v1/* e deixou o fs.stat preso dentro do else (travando a rota "/"). Este prompt definiu explicitamente os 2 blocos separados para resolver.
- **Consumo real neste prompt:** GPU **90.8%** média (**100%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **67.6 °C** média (**71 °C** pico, **88.8 W**) | CPU **35.9%** média (**50%** pico) | RAM **20.2 GB (85.4%)** | Desempenho: **47.48 tok/s**, TTFT **726 ms**, **541 tokens** em **12.1 s**.
- **Prompt enviado ao Qwen:**
```text
Escreva servidor_local.js em Node.js (CommonJS, usando http, fs e path) seguindo EXATAMENTE esta estrutura de 2 blocos dentro de http.createServer((req, res) => { ... }):

BLOCO 1 (Proxy LM Studio): se req.url.startsWith('/v1/'), crie proxyReq = http.request({ hostname: '127.0.0.1', port: 1234, path: req.url, method: req.method, headers: { ...req.headers, host: '127.0.0.1:1234' } }, (proxyRes) => { res.writeHead(proxyRes.statusCode, { ...proxyRes.headers, 'Access-Control-Allow-Origin': '*' }); proxyRes.pipe(res); }); trate proxyReq.on('error', () => { res.writeHead(502, {'Content-Type':'application/json'}); res.end(JSON.stringify({error:'LM Studio offline'})); }); faça req.pipe(proxyReq); e dê return;

BLOCO 2 (Arquivos estáticos): const cleanUrl = req.url.split('?')[0]; const rel = (cleanUrl === '/' || cleanUrl === '') ? 'index.html' : cleanUrl.replace(/^\//, ''); const filePath = path.join(__dirname, rel); Se !filePath.startsWith(__dirname), retorne 404. Use fs.stat(filePath, ...) FORA do if/else (para servir tanto index.html quanto style.css e app.js) com MIME UTF-8 para .html, .css, .js e .json.

No final: server.listen(3007, '127.0.0.1', () => console.log('Servidor ARQC Time 7 rodando em http://127.0.0.1:3007'));
```

### Prompt 11 — Corrigir Content-Type usando path.extname()
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 21:44:41
- **Para que serviu:** Garantir que o navegador renderize index.html, style.css e app.js corretamente em vez de fazer download.
- **Problema encontrado e corrigido:** Na linha 53 do Prompt 10, o Qwen usou filePath.split(".").pop(), que devolve "html" sem o ponto, enquanto o mapa de MIME tinha chaves ".html". Isso fazia o Content-Type cair em application/octet-stream (forçando download da página). Este prompt corrigiu usando path.extname(filePath).toLowerCase() + UTF-8.
- **Consumo real neste prompt:** GPU **83.2%** média (**94%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **68 °C** média (**71 °C** pico, **88.1 W**) | CPU **35%** média (**44.5%** pico) | RAM **20.3 GB (85.9%)** | Desempenho: **47.16 tok/s**, TTFT **717 ms**, **522 tokens** em **11.8 s**.
- **Prompt enviado ao Qwen:**
```text
No servidor_local.js abaixo, existe UM bug na linha 53: filePath.split('.').pop() retorna 'html' sem ponto, então mimeTypes['html'] dá undefined e o navegador faz download da página em vez de abrir!
Corrija usando path.extname(filePath).toLowerCase() e adicione '; charset=utf-8' em todos os mimeTypes. Mantenha TODO o resto idêntico:

const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/v1/')) {
    const proxyReq = http.request({
      hostname: '127.0.0.1',
      port: 1234,
      path: req.url,
      method: req.method,
      headers: { ...req.headers, host: '127.0.0.1:1234' }
    }, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, { ...proxyRes.headers, 'Access-Control-Allow-Origin': '*' });
      proxyRes.pipe(res);
    });
    proxyReq.on('error', () => {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'LM Studio offline' }));
    });
    req.pipe(proxyReq);
    return;
  }

  const cleanUrl = req.url.split('?')[0];
  const rel = (cleanUrl === '/' || cleanUrl === '') ? 'index.html' : cleanUrl.replace(/^\//, '');
  const filePath = path.join(__dirname, rel);
  if (!filePath.startsWith(__dirname)) { res.writeHead(404); res.end(); return; }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) { res.writeHead(404); res.end(); return; }
    const mimeTypes = {
      '.html': 'text/html',
      '.css': 'text/css',
      '.js': 'application/javascript',
      '.json': 'application/json'
    };
    const contentType = mimeTypes[filePath.split('.').pop()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(3007, '127.0.0.1', () => console.log('Servidor ARQC Time 7 rodando em http://127.0.0.1:3007'));
```

### Prompt 12 — Adicionar defer no script e apontar porta 3007 no index.html
- **Tipo:** Atualização / Integração | **Arquivo gerado:** `app/index.html` | **Horário:** 21:46:51
- **Para que serviu:** Atualizar o index.html para carregar app.js com atributo defer e definir a URL padrão como http://127.0.0.1:3007 (nosso proxy local anti-CORS).
- **Problema encontrado e corrigido:** Sem o atributo defer, o script no <head> executava antes do DOM existir; e a URL padrão ainda apontava direto para a porta 1234 (sujeita a CORS). Este prompt resolveu ambos no HTML.
- **Consumo real neste prompt:** GPU **88.1%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **70.4 °C** média (**74 °C** pico, **88.8 W**) | CPU **35%** média (**51.8%** pico) | RAM **20.1 GB (85.1%)** | Desempenho: **46.88 tok/s**, TTFT **1042 ms**, **1458 tokens** em **32.1 s**.
- **Prompt enviado ao Qwen:**
```text
Gere o arquivo index.html completo em português para 'Consultor & Simulador Offline de ARQC — Time 7 (IFAL BSI 2026.2)' com:
- <link rel="stylesheet" href="./style.css">
- <script src="./app.js" defer></script> (COM defer!)
- Header (#main-header): h1, .badge-container com span#lmStatus.status-badge ('Verificando...') e span.badge-offline ('✈ 100% Offline (Modo Avião)'), e section.lm-connection com input#lmUrl (value='http://127.0.0.1:3007') e button#checkLmBtn ('Verificar Conectividade').
- main.container com 4 sections (.card):
  1. #consultor-section: .quick-actions com 3 button.quick-btn com data-prompt (1: GPU vs CPU em LLMs locais; 2: Caminho dos dados Disco->RAM->PCIe->VRAM->GPU; 3: Estouro de VRAM e Swap), textarea#promptInput, .chat-controls com button#sendBtn ('Enviar Consulta') e button#clearBtn ('Limpar Chat'), div#chatOutput.chat-container, .metrics-row com spans #metricTtft, #metricTps, #metricTokens, #metricTime.
  2. #hardware-section: form#calcForm com #calcParams (value='4' step='0.1'), .row/.col com select#calcQuant (4 selected, 8, 16) e #calcVram (value='6' step='0.1'), .row/.col com #calcBand (value='192' step='0.1'), button#calcBtn ('Calcular Capacidade'), div#calcResult.
  3. #converter-section: .converter-grid com #convDec (number), #convBin (readonly), #convHex (readonly) e button.quick-btn onclick='convertNumbers()' ('Converter Agora').
  4. #history-section: div#historyList, button#clearHistoryBtn ('Limpar Histórico'), hr, h3 e ul.requirements-list listando os 3 requisitos (Modo Avião; Qwen 3.5 4B + RTX 3050 6GB; Limitações).
- footer com IFAL BSI 2026.2 - Time 7.
```

### Prompt 13 — Estilizar inputs/botões no tema escuro e alargar #lmUrl (style.css)
- **Tipo:** Refinamento visual | **Arquivo gerado:** `app/style.css` | **Horário:** 21:47:47
- **Para que serviu:** Garantir visual 100% dark mode sem botões brancos padrão do navegador e sem cortar a URL no cabeçalho.
- **Problema encontrado e corrigido:** No teste visual no Firefox, os botões Limpar Chat e Verificar Conectividade apareciam com fundo branco padrão do navegador e o campo #lmUrl cortava o texto "http://127.0.0.1:3007". Este prompt resolveu o visual no CSS.
- **Consumo real neste prompt:** GPU **91%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **74.9 °C** média (**76 °C** pico, **89.7 W**) | CPU **34.3%** média (**48.5%** pico) | RAM **20.2 GB (85.3%)** | Desempenho: **46.87 tok/s**, TTFT **503 ms**, **2567 tokens** em **55.3 s**.
- **Prompt enviado ao Qwen:**
```text
Gere o arquivo style.css completo em tema escuro moderno (#0b1120 fundo, #111827 cartões, #334155 bordas, #38bdf8 ciano, #22c55e verde, #ef4444 vermelho, #f1f5f9 texto) para o index.html.
Estilize TODOS os elementos abaixo para não sobrar nenhum botão ou input branco padrão do navegador:
- #main-header, .badge-container, .status-badge, .badge-offline, .lm-connection
- #lmUrl (min-width: 195px, background #0f172a, cor #38bdf8, borda #334155, padding 6px 10px)
- #checkLmBtn, #clearBtn (background #1e293b, texto #f1f5f9, borda #334155, padding 8px 14px, border-radius 6px, cursor pointer)
- input[type="text"], input[type="number"], select, textarea (background #0f172a, texto #f1f5f9, borda #334155, border-radius 6px, padding 8px 10px)
- main.container, section.card, .quick-actions, .quick-btn, #promptInput, .chat-controls, #sendBtn, #chatOutput.chat-container, .metrics-row (#metricTtft, #metricTps, #metricTokens, #metricTime)
- #calcForm, .row, .col, #calcBtn, #calcResult, .converter-grid (#convDec, #convBin, #convHex)
- #historyList, #clearHistoryBtn, .requirements-list, footer.
```

### Prompt 14 — Atualizar app.js com buffer SSE, reasoning_effort: none e histórico real
- **Tipo:** Atualização / Correção | **Arquivo gerado:** `app/app.js` | **Horário:** 21:49:18
- **Para que serviu:** Corrigir leitura do stream SSE, evitar espera longa no thinking ao vivo e exibir histórico salvo sem re-executar o prompt.
- **Problema encontrado e corrigido:** No teste real com o Qwen, o chat ficava 22 s esperando o modo thinking (e cortava em 512 tokens), o SSE não tinha buffer de linha, e o histórico salvava tps: 0. O Qwen gerou um arquivo muito verboso (430 linhas) que atingiu o limite de 4096 tokens e cortou 5 linhas antes do final.
- **Consumo real neste prompt:** GPU **91.4%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **76.5 °C** média (**78 °C** pico, **89.8 W**) | CPU **35%** média (**54.7%** pico) | RAM **20.4 GB (86%)** | Desempenho: **46.03 tok/s**, TTFT **731 ms**, **4096 tokens** em **89.7 s**.
- **Prompt enviado ao Qwen:**
```text
Escreva o arquivo app.js completo em JavaScript puro para o index.html (que usa <script src="./app.js" defer></script>) cumprindo TODOS os pontos abaixo:
1. No topo do arquivo (escopo global do script): const HISTORY_KEY = 'arqc_time7_history'; let loadedModel = 'qwen3.5-4b@q4_k_m';
2. Função escapeHtml(str) que escapa &, < e >.
3. Função global window.convertNumbers = function(decVal): se decVal === undefined || decVal === null, lê parseInt(document.getElementById('convDec').value, 10). Se !isNaN(val), preenche convBin.value = val.toString(2) e convHex.value = val.toString(16).toUpperCase(); senão limpa ambos.
4. Função async checkConnection(): lê lmUrl.value.trim(), faz fetch(url + '/v1/models'). Se res.ok e Array.isArray(json.data) && json.data.length > 0, define loadedModel = json.data[0].id, escreve em lmStatus 'Conectado (' + json.data.length + ' modelos)' com cor #22c55e; no catch, escreve 'Desconectado' com cor #ef4444.
5. Função async sendChat(): lê prompt = promptInput.value.trim() PRIMEIRO (se vazio retorna). Limpa promptInput.value = ''. Mostra em chatOutput o prompt do usuário escapado + '⏳ Gerando resposta...'. Faz fetch(lmUrl.value.trim() + '/v1/chat/completions', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ model: loadedModel, messages: [{role:'system', content:'Você é um consultor de Arquitetura de Computadores. Responda de forma clara e objetiva em português.'}, {role:'user', content: prompt}], stream: true, temperature: 0.4, max_tokens: 1024, reasoning_effort: 'none' }) }). Lê o stream com response.body.getReader() e TextDecoder usando buffer de linhas (buffer += decoder.decode(value, {stream:true}); lines = buffer.split(/\r?\n/); buffer = lines.pop() || ''). Para cada linha que começa com 'data:', remove 'data:', ignora '[DONE]', faz JSON.parse, extrai delta.content || delta.reasoning_content || '', acumula fullResponse, conta totalTokens, calcula firstTokenTime (TTFT em ms), tps = (totalTokens / (elapsedMs/1000)).toFixed(2), atualiza #chatOutput (com white-space:pre-wrap e escapeHtml), #metricTtft, #metricTps, #metricTokens e #metricTime. Ao final, salva no localStorage (HISTORY_KEY) com historyData.unshift({ timestamp: Date.now(), prompt, response: fullResponse, tps, ttftMs: firstTokenTime || 0, tokens: totalTokens }) e chama renderHistory().
6. Calculadora calculateParams(): lê calcParams, calcQuant, calcVram, calcBand; calcula sizeGB = params * (quant / 8) * 1.2 e tetoTps = (band / sizeGB).toFixed(1) (NÃO multiplique por 1000!). Mostra se cabe na VRAM (sizeGB <= vram) e o teto em tok/s em #calcResult.
7. renderHistory() renderiza os itens de HISTORY_KEY em #historyList com data, tps, trecho do prompt escapado e botão onclick="loadHistoryItem(index)". window.loadHistoryItem(index) exibe o prompt e a resposta salvos em #chatOutput (NÃO chame sendChat()!) e atualiza as métricas. window.clearHistory() remove HISTORY_KEY e chama renderHistory().
8. Dentro de DOMContentLoaded: ligue os listeners em #checkLmBtn -> checkConnection, #sendBtn -> sendChat, #clearBtn (limpa promptInput, chatOutput e métricas), #calcForm submit (e.preventDefault(); calculateParams()), #convDec input -> window.convertNumbers(), #clearHistoryBtn -> window.clearHistory(), e .quick-btn (SOMENTE se btn.hasAttribute('data-prompt'), preenche promptInput.value = btn.getAttribute('data-prompt')). Por fim chame checkConnection() e renderHistory().
```

### Prompt 15 — Gerar app.js enxuto (~150 linhas) sem estouro de tokens
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/app.js` | **Horário:** 21:50:47
- **Para que serviu:** Reescrever o app.js de forma compacta usando helper $() para caber com folga no limite de tokens.
- **Problema encontrado e corrigido:** O Prompt 14 ficou longo demais (430 linhas) e cortou antes de fechar o código, gerando erro de sintaxe. Este prompt resolveu limitando o tamanho para ~150 linhas.
- **Consumo real neste prompt:** GPU **90.7%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **71.2 °C** média (**75 °C** pico, **89.8 W**) | CPU **35.1%** média (**59.1%** pico) | RAM **20.4 GB (86.3%)** | Desempenho: **46.8 tok/s**, TTFT **951 ms**, **1779 tokens** em **39.0 s**.
- **Prompt enviado ao Qwen:**
```text
Escreva um app.js ENXUTO (máximo 150 linhas) usando const $ = (id) => document.getElementById(id); para evitar código repetitivo.

Regras obrigatórias (todos os IDs do index.html):
1. Topo do arquivo: const HISTORY_KEY = 'arqc_time7_history'; let loadedModel = 'qwen3.5-4b@q4_k_m';
2. escapeHtml(s): retorna String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').
3. window.convertNumbers = (decVal) => { const v = (decVal !== undefined && decVal !== null) ? parseInt(decVal, 10) : parseInt($('convDec').value, 10); $('convBin').value = isNaN(v) ? '' : v.toString(2); $('convHex').value = isNaN(v) ? '' : v.toString(16).toUpperCase(); };
4. async function checkConnection(): lê const base = $('lmUrl').value.trim(); faz fetch(base + '/v1/models'); se ok e Array.isArray(j.data) && j.data.length > 0, define loadedModel = j.data[0].id e $('lmStatus').textContent = 'Conectado (' + j.data.length + ' modelos)' em cor #22c55e; senão 'Desconectado' em #ef4444.
5. async function sendChat(): lê const prompt = $('promptInput').value.trim(); se !prompt retorna. Limpa $('promptInput').value = ''. Pega const base = $('lmUrl').value.trim(). Mostra no $('chatOutput') o prompt escapado + '⏳ Gerando resposta...'. Faz fetch(base + '/v1/chat/completions', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ model: loadedModel, messages:[{role:'system', content:'Você é um consultor de Arquitetura de Computadores. Responda de forma clara e objetiva em português.'},{role:'user', content:prompt}], stream:true, temperature:0.4, max_tokens:1024, reasoning_effort:'none' }) }). Lê stream com response.body.getReader(), TextDecoder e buffer de linhas (buffer += dec.decode(value,{stream:true}); lines = buffer.split(/\r?\n/); buffer = lines.pop() || ''). Para cada linha que começa com 'data:', tira 'data:', ignora '[DONE]', JSON.parse, pega delta.content || delta.reasoning_content || '', acumula fullResponse, conta totalTokens, calcula firstTokenTime (TTFT ms) e tps = (totalTokens / (elapsedMs/1000)).toFixed(2). Atualiza $('chatOutput') com white-space:pre-wrap e escapeHtml, e atualiza $('metricTtft'), $('metricTps'), $('metricTokens') e $('metricTime'). No fim, salva em localStorage (HISTORY_KEY) com unshift({timestamp:Date.now(), prompt, response:fullResponse, tps, ttftMs:firstTokenTime||0, tokens:totalTokens}) e chama renderHistory().
6. function calculateParams(): lê calcParams, calcQuant, calcVram, calcBand; sizeGB = params * (quant / 8) * 1.2; tetoTps = (band / sizeGB).toFixed(1). Mostra status VRAM e tetoTps em $('calcResult').
7. function renderHistory(): mostra os itens de HISTORY_KEY em $('historyList') com botão onclick='loadHistoryItem(i)'. window.loadHistoryItem = (i) => mostra o prompt, resposta e métricas salvos no $('chatOutput') sem chamar sendChat(). window.clearHistory = () => { localStorage.removeItem(HISTORY_KEY); renderHistory(); };
8. DOMContentLoaded: liga #checkLmBtn->checkConnection, #sendBtn->sendChat, #clearBtn (limpa promptInput, chatOutput e métricas), #calcForm submit (e.preventDefault(); calculateParams()), #convDec input -> window.convertNumbers(), #clearHistoryBtn->window.clearHistory(), e .quick-btn (só se btn.hasAttribute('data-prompt'), copia data-prompt para promptInput). Chama checkConnection() e renderHistory().
```

### Prompt 16 — Corrigir 4 bugs de execução no app.js enxuto
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/app.js` | **Horário:** 21:52:30
- **Para que serviu:** Fazer o streaming OpenAI, a cor do texto no modo escuro e o histórico funcionarem corretamente.
- **Problema encontrado e corrigido:** Na revisão do Prompt 15, encontramos 4 bugs: (1) lia data.content em vez de data.choices[0].delta.content e dava break no 1º token; (2) usava color:#333 (invisível no fundo escuro); (3) sobrescrevia o histórico inteiro em vez de usar unshift e deixava tps fora de escopo; (4) definia window.clearHistory depois de um return antecipado. Este prompt corrigiu os 4.
- **Consumo real neste prompt:** GPU **90.8%** média (**100%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **72.1 °C** média (**75 °C** pico, **89.8 W**) | CPU **34.8%** média (**57.8%** pico) | RAM **20.7 GB (87.4%)** | Desempenho: **46.24 tok/s**, TTFT **1705 ms**, **2181 tokens** em **48.9 s**.
- **Prompt enviado ao Qwen:**
```text
Corrija EXATAMENTE estes 4 bugs no app.js abaixo mantendo todo o resto enxuto e funcional:
1. Linha 67 (OpenAI SSE): o texto vem em `const delta = data.choices?.[0]?.delta || {}; const content = delta.content || delta.reasoning_content || '';` (NÃO `data.content`). Remova o `break;` da linha 73! Para TTFT, faça apenas `if (content && ttftMs === 0) ttftMs = Date.now() - startTime;` e atualize `$('chatOutput').innerHTML = '<strong>Você:</strong> ' + escapeHtml(prompt) + '<br><br><div style="color:#f1f5f9; white-space:pre-wrap;">' + escapeHtml(fullResponse) + '</div>';` em tempo real dentro do loop.
2. Cor do texto no tema escuro: troque `color:#333` por `color:#f1f5f9; white-space:pre-wrap;` nas linhas 82 e 128 (senão o texto fica invisível no fundo escuro).
3. Linha 92 (Histórico): declare `let tps = '0';` ANTES do `try` (senão dá ReferenceError fora do try!). E em vez de sobrescrever o histórico com `[{...}]`, leia `const prev = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); prev.unshift({ timestamp: Date.now(), prompt, response: fullResponse, tps, ttftMs, tokens: totalTokens }); localStorage.setItem(HISTORY_KEY, JSON.stringify(prev));`.
4. `window.clearHistory` e `window.loadHistoryItem`: defina AMBAS no escopo global FORA de `renderHistory()` (pois quando o histórico está vazio, `renderHistory` dá `return` antes e `window.clearHistory` ficava undefined!).

Código atual:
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
```

### Prompt 17 — Remover declaração duplicada de "let tps" no app.js
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/app.js` | **Horário:** 21:53:59
- **Para que serviu:** Eliminar erro de sintaxe na linha 41 do app.js.
- **Problema encontrado e corrigido:** No Prompt 16, o Qwen declarou tps na linha 37 e escreveu "let tps = '0'" de novo na linha 41, gerando SyntaxError: Identifier 'tps' has already been declared. Este prompt removeu a linha duplicada.
- **Consumo real neste prompt:** GPU **90.5%** média (**100%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **72 °C** média (**75 °C** pico, **89.4 W**) | CPU **34.6%** média (**62.1%** pico) | RAM **20.6 GB (86.9%)** | Desempenho: **46.03 tok/s**, TTFT **1512 ms**, **1993 tokens** em **44.8 s**.
- **Prompt enviado ao Qwen:**
```text
No app.js abaixo deu `SyntaxError: Identifier 'tps' has already been declared` porque `tps = '0'` já está declarado na linha 37 e foi declarado de novo na linha 41 (`let tps = '0';`).
Remova APENAS a linha duplicada `let tps = '0';` e devolva o código completo e idêntico no resto:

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
    let tps = '0';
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
```

### Prompt 18 — Tratar preflight CORS (OPTIONS -> 204) no servidor_local.js
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 22:06:15
- **Para que serviu:** Permitir requisições POST do Firefox sem erro de NetworkError.
- **Problema encontrado e corrigido:** Ao clicar em Enviar Consulta no Firefox, deu "Erro: NetworkError when attempting to fetch resource." porque o navegador enviava uma requisição OPTIONS (preflight CORS) antes do POST, e o servidor a repassava ao LM Studio (que respondia 400 Bad Request). Este prompt resolveu respondendo 204 com os headers CORS no OPTIONS.
- **Consumo real neste prompt:** GPU **86.6%** média (**94%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **66.9 °C** média (**70 °C** pico, **88 W**) | CPU **35.6%** média (**53.2%** pico) | RAM **21.2 GB (89.5%)** | Desempenho: **47.36 tok/s**, TTFT **856 ms**, **595 tokens** em **13.4 s**.
- **Prompt enviado ao Qwen:**
```text
No Firefox deu 'NetworkError when attempting to fetch resource' porque o navegador manda uma requisição de preflight CORS `OPTIONS /v1/chat/completions` antes do POST, e o servidor_local.js abaixo estava repassando o OPTIONS pro LM Studio (que devolve 400).

Corrija o servidor_local.js abaixo adicionando no topo de http.createServer((req, res) => { ... }):
1. Um objeto const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization' };
2. Se req.method === 'OPTIONS': responda imediatamente `res.writeHead(204, corsHeaders); res.end(); return;`
3. No proxy `/v1/*`, inclua `...corsHeaders` nos headers de `res.writeHead(proxyRes.statusCode, { ...proxyRes.headers, ...corsHeaders })` e também no erro 502.

Mantenha TODO o resto idêntico:

const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/v1/')) {
    const proxyReq = http.request({
      hostname: '127.0.0.1',
      port: 1234,
      path: req.url,
      method: req.method,
      headers: { ...req.headers, host: '127.0.0.1:1234' }
    }, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, { ...proxyRes.headers, 'Access-Control-Allow-Origin': '*' });
      proxyRes.pipe(res);
    });
    proxyReq.on('error', () => {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'LM Studio offline' }));
    });
    req.pipe(proxyReq);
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
```

### Prompt 19 — Adicionar endpoint GET /api/telemetry no servidor_local.js
- **Tipo:** Nova funcionalidade | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 22:13:21
- **Para que serviu:** Integrar monitoramento em tempo real de GPU %, VRAM, temperatura, potência, CPU % e RAM diretamente no backend da aplicação.
- **Consumo real neste prompt:** GPU **90.6%** média (**100%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **70.1 °C** média (**74 °C** pico, **88.9 W**) | CPU **34.4%** média (**55.8%** pico) | RAM **19.7 GB (83.1%)** | Desempenho: **46.66 tok/s**, TTFT **1002 ms**, **1414 tokens** em **31.3 s**.
- **Prompt enviado ao Qwen:**
```text
Atualize o servidor_local.js abaixo para adicionar o endpoint `GET /api/telemetry` mantendo TODO o proxy `/v1/*`, o CORS (`OPTIONS` -> 204) e os arquivos estáticos exatamente funcionando.

Requisitos do `GET /api/telemetry`:
1. Importe também `os` e `{ execFile } = require('child_process')`.
2. Calcule `cpuUtilPct` comparando `os.cpus()` com a amostra anterior (`prevCpu`) num `setInterval` a cada 1000 ms (guardando `latestCpuPct`).
3. Leia a GPU NVIDIA executando `execFile('nvidia-smi', ['--query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu,power.draw', '--format=csv,noheader,nounits'], { timeout: 2500 }, cb)`. Parseie `name`, `utilPct`, `vramUsedMiB`, `vramTotalMiB`, `vramPct = Number(((vramUsedMiB/vramTotalMiB)*100).toFixed(1))`, `tempC`, `powerW`.
4. Calcule RAM com `os.totalmem()` e `os.freemem()`: `totalGB`, `usedGB` (2 casas) e `utilPct` (1 casa).
5. Quando `req.method === 'GET' && req.url.startsWith('/api/telemetry')`, responda HTTP 200 JSON com `{ ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' }` contendo `{ gpu: { name, utilPct, vramUsedMiB, vramTotalMiB, vramPct, tempC, powerW }, cpu: { utilPct: latestCpuPct, cores: os.cpus().length }, ram: { usedGB, totalGB, utilPct } }`.

Servidor atual:
const http = require('http');
const fs = require('fs');
const path = require('path');

const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization' };

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, corsHeaders); res.end(); return; }
  if (req.url.startsWith('/v1/')) {
    const proxyReq = http.request({ hostname: '127.0.0.1', port: 1234, path: req.url, method: req.method, headers: { ...req.headers, host: '127.0.0.1:1234' } }, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, { ...proxyRes.headers, ...corsHeaders });
      proxyRes.pipe(res);
    });
    proxyReq.on('error', () => { res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders }); res.end(JSON.stringify({ error: 'LM Studio offline' })); });
    req.pipe(proxyReq);
    return;
  }
  const cleanUrl = req.url.split('?')[0];
  const rel = (cleanUrl === '/' || cleanUrl === '') ? 'index.html' : cleanUrl.replace(/^\//, '');
  const filePath = path.join(__dirname, rel);
  if (!filePath.startsWith(__dirname)) { res.writeHead(404); res.end(); return; }
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) { res.writeHead(404); res.end(); return; }
    const mimeTypes = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8' };
    const contentType = mimeTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(3007, '127.0.0.1', () => console.log('Servidor ARQC Time 7 rodando em http://127.0.0.1:3007'));
```

### Prompt 20 — Corrigir cálculo de CPU, RAM (%) e 6 colunas do nvidia-smi
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 22:15:26
- **Para que serviu:** Ajustar os 3 erros de cálculo no endpoint de telemetria.
- **Problema encontrado e corrigido:** O código do Prompt 19 tinha 3 bugs: (1) verificava parts.length >= 7 mas a consulta do nvidia-smi retorna 6 colunas; (2) tratava os.cpus()[i].times como array em vez de objeto; (3) esqueceu de multiplicar a porcentagem da RAM por 100. Este prompt foi enviado para corrigir esses 3 pontos.
- **Consumo real neste prompt:** GPU **90%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **70 °C** média (**74 °C** pico, **89.2 W**) | CPU **35.4%** média (**43.9%** pico) | RAM **19.9 GB (84.2%)** | Desempenho: **46.55 tok/s**, TTFT **647 ms**, **1382 tokens** em **30.3 s**.
- **Prompt enviado ao Qwen:**
```text
Corrija EXATAMENTE estes 3 bugs no servidor_local.js abaixo:
1. Cálculo de CPU: `cpus[i].times` é um objeto `{user, nice, sys, idle, irq}`, não um array! Crie `function getCpuTotals() { let idle = 0, total = 0; for (const c of os.cpus()) { for (const v of Object.values(c.times)) total += v; idle += c.times.idle; } return { idle, total }; }`, guarde `let prevCpu = getCpuTotals();` e no `setInterval(..., 1000)` faça `const cur = getCpuTotals(); const id = cur.idle - prevCpu.idle; const tot = cur.total - prevCpu.total; prevCpu = cur; if (tot > 0) latestCpuPct = Number((((tot - id) / tot) * 100).toFixed(1));`.
2. Parse do `nvidia-smi`: são 6 colunas (não 7!), então use `if (parts.length >= 6)`.
3. Porcentagem de RAM: multiplique por 100! `utilPct: Number(((usedMem / totalMem) * 100).toFixed(1))`.

Mantenha TODO o resto (CORS OPTIONS->204, proxy `/v1/*`, arquivos estáticos com UTF-8, porta 3007) idêntico e funcional!
```

### Prompt 21 — Adicionar seção de Monitoramento de Hardware ao Vivo no index.html
- **Tipo:** Nova funcionalidade | **Arquivo gerado:** `app/index.html` | **Horário:** 22:16:32
- **Para que serviu:** Criar os 5 cards de telemetria (GPU, VRAM, Temp GPU, CPU e RAM) no topo do site.
- **Consumo real neste prompt:** GPU **91.3%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **74.7 °C** média (**76 °C** pico, **89.7 W**) | CPU **35%** média (**51%** pico) | RAM **20.1 GB (85%)** | Desempenho: **46.19 tok/s**, TTFT **746 ms**, **3000 tokens** em **65.7 s**.
- **Prompt enviado ao Qwen:**
```text
Gere o arquivo index.html completo mantendo TODO o conteúdo do Consultor & Simulador Offline de ARQC — Time 7 (IFAL BSI 2026.2) e adicionando:
1. No <head>, além de `./style.css` e `./app.js` (com defer), importe também `<link rel="stylesheet" href="./telemetry.css">` e `<script src="./telemetry.js" defer></script>`.
2. Logo no TOPO de `<main class="container">` (antes de `#consultor-section`), adicione `<section id="telemetry-section" class="card">` com título `<h2>Monitoramento de Hardware em Tempo Real</h2>` e `<div class="telemetry-grid">` contendo 5 cards (`.tel-card`):
   - Card 1 (GPU Uso): `<div class="tel-label">GPU (Uso)</div><div class="tel-val" id="telGpuUtil">--%</div><div class="tel-sub" id="telGpuName">Detectando...</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barGpu"></div></div>`
   - Card 2 (VRAM): `<div class="tel-label">VRAM (GPU)</div><div class="tel-val" id="telVram">-- MiB</div><div class="tel-sub" id="telVramPct">--%</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barVram"></div></div>`
   - Card 3 (Temperatura GPU): `<div class="tel-label">Temp GPU</div><div class="tel-val" id="telTemp">-- °C</div><div class="tel-sub" id="telPower">-- W</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barTemp"></div></div>`
   - Card 4 (CPU): `<div class="tel-label">CPU (Uso)</div><div class="tel-val" id="telCpu">--%</div><div class="tel-sub" id="telCpuCores">-- threads</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barCpu"></div></div>`
   - Card 5 (Memória RAM): `<div class="tel-label">Memória RAM</div><div class="tel-val" id="telRam">-- GB</div><div class="tel-sub" id="telRamPct">--%</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barRam"></div></div>`
3. Mantenha TODOS os outros IDs exatos no Header e nas outras 4 seções: `#main-header`, `#lmStatus`, `#lmUrl` (value='http://127.0.0.1:3007'), `#checkLmBtn`, `#consultor-section`, 3 `.quick-btn` com `data-prompt`, `#promptInput`, `#sendBtn`, `#clearBtn`, `#chatOutput`, `#metricTtft`, `#metricTps`, `#metricTokens`, `#metricTime`, `#hardware-section`, `#calcForm`, `#calcParams`, `#calcQuant`, `#calcVram`, `#calcBand`, `#calcBtn`, `#calcResult`, `#converter-section`, `#convDec`, `#convBin`, `#convHex`, botão `onclick="convertNumbers()"`, `#history-section`, `#historyList`, `#clearHistoryBtn`, `.requirements-list` e `footer`.
```

### Prompt 22 — Estilos dark mode dos cards de telemetria (telemetry.css)
- **Tipo:** Nova funcionalidade | **Arquivo gerado:** `app/telemetry.css` | **Horário:** 22:16:43
- **Para que serviu:** Criar o layout em grid e barras de progresso coloridas para os 5 cards de hardware em tempo real.
- **Consumo real neste prompt:** GPU **83.4%** média (**94%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **74.7 °C** média (**75 °C** pico, **89.5 W**) | CPU **36.1%** média (**51%** pico) | RAM **20.4 GB (86.1%)** | Desempenho: **46.77 tok/s**, TTFT **474 ms**, **439 tokens** em **9.9 s**.
- **Prompt enviado ao Qwen:**
```text
Crie o arquivo telemetry.css em tema escuro moderno para os cards de monitoramento de hardware:
- `.telemetry-grid`: display grid, grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)), gap: 12px, margin-top: 12px.
- `.tel-card`: background #0f172a, border: 1px solid #334155, border-radius: 10px, padding: 12px 14px.
- `.tel-label`: font-size 0.75rem, text-transform uppercase, color #94a3b8, letter-spacing 0.04em.
- `.tel-val`: font-size 1.45rem, font-weight 700, color #f1f5f9, margin: 4px 0 2px.
- `.tel-sub`: font-size 0.78rem, color #94a3b8.
- `.tel-bar-bg`: height 7px, background #1e293b, border-radius 999px, overflow hidden, margin-top 8px.
- `.tel-bar-fill`: height 100%, width 0%, border-radius 999px, transition: width 0.3s ease.
- Cores das barras: `#barGpu` (#38bdf8), `#barVram` (#a855f7), `#barTemp` (#f59e0b), `#barCpu` (#22c55e), `#barRam` (#f43f5e).
```

### Prompt 23 — Script de atualização contínua da telemetria (telemetry.js)
- **Tipo:** Nova funcionalidade | **Arquivo gerado:** `app/telemetry.js` | **Horário:** 22:17:01
- **Para que serviu:** Fazer polling em /api/telemetry a cada 1,2 s atualizando valores, barras e cor de alerta de temperatura.
- **Consumo real neste prompt:** GPU **91%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **74.7 °C** média (**75 °C** pico, **89.3 W**) | CPU **36.1%** média (**48.7%** pico) | RAM **20.6 GB (87.1%)** | Desempenho: **46.45 tok/s**, TTFT **584 ms**, **784 tokens** em **17.5 s**.
- **Prompt enviado ao Qwen:**
```text
Crie o arquivo telemetry.js (carregado com defer) que faz polling de telemetria de hardware em tempo real a cada 1200 ms.

Requisitos:
1. Função `async function updateTelemetry()`: lê `const base = (document.getElementById('lmUrl')?.value || 'http://127.0.0.1:3007').trim();`, faz `fetch(base + '/api/telemetry')` e converte `const data = await res.json();`.
2. Atualiza os elementos com segurança (verificando se existem):
   - GPU: `#telGpuUtil` = `${data.gpu.utilPct ?? '--'}%`, `#telGpuName` = `data.gpu.name || 'Sem GPU'`, `#barGpu.style.width` = `${Math.min(100, data.gpu.utilPct || 0)}%`.
   - VRAM: `#telVram` = `${data.gpu.vramUsedMiB ?? '--'} MiB`, `#telVramPct` = `${data.gpu.vramUsedMiB ?? '--'} / ${data.gpu.vramTotalMiB ?? '--'} MiB (${data.gpu.vramPct ?? '--'}%)`, `#barVram.style.width` = `${Math.min(100, data.gpu.vramPct || 0)}%`.
   - Temp GPU: `#telTemp` = `${data.gpu.tempC ?? '--'} °C`, `#telPower` = `${data.gpu.powerW ?? '--'} W`, `#barTemp.style.width` = `${Math.min(100, data.gpu.tempC || 0)}%` (mude a cor de `#barTemp` para `#ef4444` se tempC >= 80, `#f59e0b` se >= 65, senão `#22c55e`).
   - CPU: `#telCpu` = `${data.cpu.utilPct ?? '--'}%`, `#telCpuCores` = `${data.cpu.cores ?? '--'} threads`, `#barCpu.style.width` = `${Math.min(100, data.cpu.utilPct || 0)}%`.
   - RAM: `#telRam` = `${data.ram.usedGB ?? '--'} GB`, `#telRamPct` = `de ${data.ram.totalGB ?? '--'} GB (${data.ram.utilPct ?? '--'}%)`, `#barRam.style.width` = `${Math.min(100, data.ram.utilPct || 0)}%`.
3. Em `DOMContentLoaded`: chama `updateTelemetry()` imediatamente e inicia `setInterval(updateTelemetry, 1200)`.
```

### Prompt 24 — Integrar /api/telemetry mantendo o servidor_local.js intacto
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 22:18:58
- **Para que serviu:** Unir o código de telemetria ao servidor funcional do Prompt 18 sem quebrar o proxy /v1/*.
- **Problema encontrado e corrigido:** No Prompt 20, sem o código base colado no prompt, o Qwen reescreveu o servidor do zero trocando /api/telemetry por /status e quebrando o proxy do LM Studio. Este prompt passou o servidor do Prompt 18 como base exata para manter tudo funcionando.
- **Consumo real neste prompt:** GPU **88.3%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **69.1 °C** média (**74 °C** pico, **88.6 W**) | CPU **35.7%** média (**48.4%** pico) | RAM **20.8 GB (87.8%)** | Desempenho: **46.41 tok/s**, TTFT **1154 ms**, **1226 tokens** em **27.6 s**.
- **Prompt enviado ao Qwen:**
```text
Mantenha 100% do servidor_local.js abaixo (CORS OPTIONS->204, proxy /v1/* para 127.0.0.1:1234 e arquivos estáticos com UTF-8) e APENAS adicione:
1. const os = require("os"); const { execFile } = require("child_process");
2. function getCpuTotals() { let idle = 0, total = 0; for (const c of os.cpus()) { for (const v of Object.values(c.times)) total += v; idle += c.times.idle; } return { idle, total }; } com let prevCpu = getCpuTotals(); let latestCpuPct = 0; e setInterval(() => { const cur = getCpuTotals(); const id = cur.idle - prevCpu.idle; const tot = cur.total - prevCpu.total; prevCpu = cur; if (tot > 0) latestCpuPct = Number((((tot - id) / tot) * 100).toFixed(1)); }, 1000);
3. Antes do bloco /v1/*, trate if (req.method === "GET" && req.url.startsWith("/api/telemetry")): rode execFile("nvidia-smi", ["--query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu,power.draw", "--format=csv,noheader,nounits"], { timeout: 2500 }, (err, stdout) => { ... }). Parseie a primeira linha com parts = stdout.trim().split(/\r?\n/)[0].split(",").map(s => s.trim()) verificando if (parts.length >= 6) -> { name: parts[0], utilPct: parseFloat(parts[1]), vramUsedMiB: parseFloat(parts[2]), vramTotalMiB: parseFloat(parts[3]), vramPct: Number(((parseFloat(parts[2]) / parseFloat(parts[3])) * 100).toFixed(1)), tempC: parseFloat(parts[4]), powerW: parseFloat(parts[5]) }. Calcule RAM com os.totalmem() e os.freemem() (usedGB, totalGB, utilPct: Number(((usedMem / totalMem) * 100).toFixed(1))). Responda 200 JSON com { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" } e { gpu, cpu: { utilPct: latestCpuPct, cores: os.cpus().length }, ram }.

Código base (NÃO quebre nada abaixo):
const http = require('http');
const fs = require('fs');
const path = require('path');

const corsHeaders = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization' };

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
```

### Prompt 25 — Inserir os 5 cards no index.html sem cortar o arquivo
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/index.html` | **Horário:** 22:19:42
- **Para que serviu:** Garantir o index.html completo até </html> com os 5 cards de telemetria e todos os IDs originais preservados.
- **Problema encontrado e corrigido:** No Prompt 21, o HTML gerado ficou muito longo (195 linhas) e estourou o limite de 3000 tokens cortando no meio da calculadora. Este prompt passou o HTML enxuto do Prompt 12 pedindo apenas as 2 inserções necessárias.
- **Consumo real neste prompt:** GPU **91%** média (**100%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **74.6 °C** média (**76 °C** pico, **89.6 W**) | CPU **34.9%** média (**53.8%** pico) | RAM **21.1 GB (88.9%)** | Desempenho: **46.12 tok/s**, TTFT **1393 ms**, **1945 tokens** em **43.6 s**.
- **Prompt enviado ao Qwen:**
```text
Pegue o index.html abaixo e faça APENAS 2 inserções, mantendo TODO o restante linha por linha idêntico:
1. No <head>, logo após <script src="./app.js" defer></script>, adicione:
   <link rel="stylesheet" href="./telemetry.css">
   <script src="./telemetry.js" defer></script>
2. Logo após <main class="container"> (antes de <!-- 1. Consultor Section -->), insira:
    <section id="telemetry-section" class="card">
        <h2>Monitoramento de Hardware em Tempo Real</h2>
        <div class="telemetry-grid">
            <div class="tel-card"><div class="tel-label">GPU (Uso)</div><div class="tel-val" id="telGpuUtil">--%</div><div class="tel-sub" id="telGpuName">Detectando...</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barGpu"></div></div></div>
            <div class="tel-card"><div class="tel-label">VRAM (GPU)</div><div class="tel-val" id="telVram">-- MiB</div><div class="tel-sub" id="telVramPct">--%</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barVram"></div></div></div>
            <div class="tel-card"><div class="tel-label">Temp GPU</div><div class="tel-val" id="telTemp">-- °C</div><div class="tel-sub" id="telPower">-- W</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barTemp"></div></div></div>
            <div class="tel-card"><div class="tel-label">CPU (Uso)</div><div class="tel-val" id="telCpu">--%</div><div class="tel-sub" id="telCpuCores">-- threads</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barCpu"></div></div></div>
            <div class="tel-card"><div class="tel-label">Memória RAM</div><div class="tel-val" id="telRam">-- GB</div><div class="tel-sub" id="telRamPct">--%</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barRam"></div></div></div>
        </div>
    </section>

HTML atual:
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Consultor & Simulador Offline de ARQC — Time 7 (IFAL BSI 2026.2)</title>
    <link rel="stylesheet" href="./style.css">
    <script src="./app.js" defer></script>
</head>
<body>

<header id="main-header">
    <div class="container header-content">
        <h1>Consultor & Simulador Offline de ARQC — Time 7 (IFAL BSI 2026.2)</h1>
        
        <div class="badge-container">
            <span id="lmStatus" class="status-badge">Verificando...</span>
            <span class="badge-offline">✈ 100% Offline (Modo Avião)</span>
        </div>

        <section class="lm-connection">
            <input type="text" id="lmUrl" value="http://127.0.0.1:3007" placeholder="URL do LM Local">
            <button id="checkLmBtn">Verificar Conectividade</button>
        </section>
    </div>
</header>

<main class="container">
    
    <!-- 1. Consultor Section -->
    <section id="consultor-section" class="card">
        <h2>Consultor de LLMs Locais</h2>
        
        <div class="quick-actions">
            <button class="quick-btn" data-prompt="Compare performance e uso de memória entre modelos rodando em GPU vs CPU (ex: Ollama, LM Studio).">1. GPU vs CPU em LLMs locais</button>
            <button class="quick-btn" data-prompt="Explique o fluxo de dados desde o Disco até a VRAM da GPU (Disco->RAM->PCIe->VRAM) e gargalos potenciais.">2. Caminho dos dados Disco->RAM->PCIe->VRAM->GPU</button>
            <button class="quick-btn" data-prompt="Descreva os sintomas de estouro de VRAM, o conceito de Swap em GPUs (CPU RAM) e como mitigar isso.">3. Estouro de VRAM e Swap</button>
        </div>

        <textarea id="promptInput" rows="5" placeholder="Digite sua consulta sobre ARQC aqui..."></textarea>
        
        <div class="chat-controls">
            <button id="sendBtn">Enviar Consulta</button>
            <button id="clearBtn">Limpar Chat</button>
        </div>

        <div id="chatOutput" class="chat-container"></div>

        <div class="metrics-row">
            <span id="metricTtft">TTFT: -</span>
            <span id="metricTps">TPS: -</span>
            <span id="metricTokens">Tokens/s: -</span>
            <span id="metricTime">Tempo Total: -</span>
        </div>
    </section>

    <!-- 2. Hardware Section -->
    <section id="hardware-section" class="card">
        <h2>Simulador de Capacidade (VRAM)</h2>
        
        <form id="calcForm">
            <div class="row col">
                <label for="calcParams">Parâmetros (B):</label>
                <input type="number" id="calcParams" value="4" step="0.1">
            </div>

            <div class="row col">
                <label for="calcQuant">Precisão:</label>
                <select id="calcQuant">
                    <option value="4">FP16 (4 bits)</option>
                    <option value="8">INT8 (8 bits)</option>
                    <option value="16" selected>BF16/FP16 (16 bits)</option>
                </select>
            </div>

            <div class="row col">
                <label for="calcVram">VRAM Disponível (GB):</label>
                <input type="number" id="calcVram" value="6" step="0.1">
            </div>

            <div class="row col">
                <label for="calcBand">Largura de Banda PCIe (GB/s):</label>
                <input type="number" id="calcBand" value="192" step="0.1">
            </div>

            <button id="calcBtn">Calcular Capacidade</button>
        </form>

        <div id="calcResult"></div>
    </section>

    <!-- 3. Converter Section -->
    <section id="converter-section" class="card">
        <h2>Conversor de Bits (Decimal/Binário/Hex)</h2>
        
        <div class="converter-grid">
            <input type="number" id="convDec" placeholder="Decimal">
            <input type="text" id="convBin" readonly placeholder="Binário">
            <input type="text" id="convHex" readonly placeholder="Hexadecimal">
            
            <button class="quick-btn" onclick="convertNumbers()">Converter Agora</button>
        </div>
    </section>

    <!-- 4. History Section -->
    <section id="history-section" class="card">
        <h2>Histórico e Requisitos</h2>
        
        <div id="historyList"></div>
        
        <hr>
        
        <h3>Requisitos do Sistema (Time 7)</h3>
        <ul class="requirements-list">
            <li><strong>Modo Avião:</strong> Operação offline total, sem dependência de internet.</li>
            <li><strong>Hardware Base:</strong> Qwen 3.5 4B + RTX 3050 6GB (Simulado).</li>
            <li><strong>Limitações:</strong> Simulação de gargalos de VRAM e latência PCIe.</li>
        </ul>

        <button id="clearHistoryBtn">Limpar Histórico</button>
    </section>

</main>

<footer>
    IFAL BSI 2026.2 - Time 7
</footer>

</body>
</html>
```

### Prompt 26 — Corrigir seletores de ID das barras no telemetry.css
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/telemetry.css` | **Horário:** 22:19:52
- **Para que serviu:** Fazer as cores das barras de progresso aparecerem corretamente nos 5 cards.
- **Problema encontrado e corrigido:** No Prompt 22, o Qwen usou seletores de classe (.bar-gpu, .bar-vram, etc.) enquanto o HTML usa IDs (#barGpu, #barVram, #barTemp, #barCpu, #barRam). Este prompt trocou os seletores para ID.
- **Consumo real neste prompt:** GPU **83.9%** média (**93%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **74.6 °C** média (**75 °C** pico, **89.3 W**) | CPU **37%** média (**47.8%** pico) | RAM **21.4 GB (90.1%)** | Desempenho: **46.5 tok/s**, TTFT **463 ms**, **443 tokens** em **10.0 s**.
- **Prompt enviado ao Qwen:**
```text
No telemetry.css abaixo, troque os seletores de classe .bar-gpu, .bar-vram, .bar-temp, .bar-cpu, .bar-ram pelos seletores de ID #barGpu, #barVram, #barTemp, #barCpu, #barRam para bater com os IDs do HTML:

.telemetry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.tel-card {
  background-color: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 12px 14px;
}

.tel-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: #94a3b8;
  letter-spacing: 0.04em;
}

.tel-val {
  font-size: 1.45rem;
  font-weight: 700;
  color: #f1f5f9;
  margin: 4px 0 2px;
}

.tel-sub {
  font-size: 0.78rem;
  color: #94a3b8;
}

.tel-bar-bg {
  height: 7px;
  background-color: #1e293b;
  border-radius: 999px;
  overflow: hidden;
  margin-top: 8px;
}

.tel-bar-fill {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  transition: width 0.3s ease;
}

/* Cores das barras */
.bar-gpu { background-color: #38bdf8; }
.bar-vram { background-color: #a855f7; }
.bar-temp { background-color: #f59e0b; }
.bar-cpu { background-color: #22c55e; }
.bar-ram { background-color: #f43f5e; }
```

### Prompt 27 — Corrigir cor da barra de temperatura no telemetry.js
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/telemetry.js` | **Horário:** 22:20:10
- **Para que serviu:** Alterar a cor de fundo da barra conforme a temperatura da GPU (verde/amarelo/vermelho).
- **Problema encontrado e corrigido:** Na linha 33 do Prompt 23, o Qwen alterou style.color (cor de texto) em vez de style.backgroundColor (cor da barra). Este prompt corrigiu a propriedade CSS.
- **Consumo real neste prompt:** GPU **89.1%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **74.8 °C** média (**76 °C** pico, **89.7 W**) | CPU **36.5%** média (**57.4%** pico) | RAM **21.5 GB (90.6%)** | Desempenho: **46.51 tok/s**, TTFT **675 ms**, **784 tokens** em **17.5 s**.
- **Prompt enviado ao Qwen:**
```text
No telemetry.js abaixo, na linha 33 troque style.color = barTempColor; por style.backgroundColor = barTempColor; para colorir a barra de progresso de temperatura corretamente. Mantenha o resto idêntico:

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
            document.getElementById('barTemp').style.color = barTempColor;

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
```

### Prompt 28 — Separar headers HTTP do JSON no /api/telemetry
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 22:21:34
- **Para que serviu:** Evitar erro de header HTTP inválido no Node.js ao responder /api/telemetry.
- **Problema encontrado e corrigido:** No Prompt 24, o Qwen passou o objeto inteiro (incluindo gpu, cpu e ram) dentro de res.writeHead(200, response), o que causava erro de header HTTP inválido. Este prompt separou headers e body corretamente.
- **Consumo real neste prompt:** GPU **87.7%** média (**95%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **69.5 °C** média (**74 °C** pico, **88.8 W**) | CPU **34.8%** média (**50.7%** pico) | RAM **21.1 GB (89%)** | Desempenho: **46.36 tok/s**, TTFT **1172 ms**, **1287 tokens** em **28.9 s**.
- **Prompt enviado ao Qwen:**
```text
Corrija APENAS as linhas 53 a 56 do servidor_local.js abaixo (mantendo todo o resto idêntico):
1. Linha 53: para converter bytes em GB, divida por `1024 ** 3` (NÃO `(usedMem / 1024) / 1024` que dá MiB!).
2. Linhas 54–56: NÃO passe `gpu`, `cpu` e `ram` dentro de `res.writeHead` (isso gera erro de header HTTP inválido!). Faça:
   `const headers = { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' };`
   `const body = { gpu: gpuData, cpu: { utilPct: latestCpuPct, cores: os.cpus().length }, ram: ramData };`
   `res.writeHead(200, headers);`
   `res.end(JSON.stringify(body));`

Código atual:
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
      const ramData = { usedGB: Number(((usedMem / 1024) / 1024).toFixed(2)), totalGB: Number(((totalMem / 1024) / 1024).toFixed(2)), utilPct: Number(((usedMem / totalMem) * 100).toFixed(1)) };
      const response = { ...corsHeaders, "Content-Type": "application/json; charset=utf-8", gpu: gpuData, cpu: { utilPct: latestCpuPct, cores: os.cpus().length }, ram: ramData };
      res.writeHead(200, response);
      res.end(JSON.stringify(response));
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
```

### Prompt 29 — Corrigir conversão de RAM de bytes para GB (1073741824)
- **Tipo:** Correção de erro | **Arquivo gerado:** `app/servidor_local.js` | **Horário:** 22:23:52
- **Para que serviu:** Exibir o consumo de RAM em GB corretos (ex.: 21,82 / 23,69 GB).
- **Problema encontrado e corrigido:** Ao testar /api/telemetry ao vivo, a RAM aparecia como 21730.3 GB (em MB) porque o código dividia por 1024*1024 em vez de 1024^3 (1073741824). Este último prompt corrigiu o divisor e deixou o monitoramento 100% preciso.
- **Consumo real neste prompt:** GPU **89.7%** média (**100%** pico) | VRAM **4195 MiB (68.3%)** | Temp GPU **69.8 °C** média (**74 °C** pico, **89.3 W**) | CPU **36%** média (**52.7%** pico) | RAM **21.8 GB (91.9%)** | Desempenho: **46.01 tok/s**, TTFT **1291 ms**, **1231 tokens** em **28.0 s**.
- **Prompt enviado ao Qwen:**
```text
Na linha 53 do servidor_local.js abaixo, o valor está saindo em MB (21730.3 GB!) porque dividiu só por 1024*1024. Substitua a linha 53 EXATAMENTE por:
const ramData = { usedGB: Number((usedMem / 1073741824).toFixed(2)), totalGB: Number((totalMem / 1073741824).toFixed(2)), utilPct: Number(((usedMem / totalMem) * 100).toFixed(1)) };
E remova a linha 54 não usada (`const response = ...`). Mantenha TODO o resto idêntico:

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
      const ramData = { usedGB: Number(((usedMem / 1024) / 1024).toFixed(2)), totalGB: Number(((totalMem / 1024) / 1024).toFixed(2)), utilPct: Number(((usedMem / totalMem) * 100).toFixed(1)) };
      const response = { ...corsHeaders, "Content-Type": "application/json; charset=utf-8", gpu: gpuData, cpu: { utilPct: latestCpuPct, cores: os.cpus().length }, ram: ramData };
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
```


---

# Código Completo da Aplicação (100% Gerado pelo Qwen 3.5 4B)

## `app/servidor_local.js`

```javascript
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
```

## `app/index.html`

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Consultor & Simulador Offline de ARQC — Time 7 (IFAL BSI 2026.2)</title>
    <link rel="stylesheet" href="./style.css">
    <script src="./app.js" defer></script>
    <link rel="stylesheet" href="./telemetry.css">
    <script src="./telemetry.js" defer></script>
</head>
<body>

<header id="main-header">
    <div class="container header-content">
        <h1>Consultor & Simulador Offline de ARQC — Time 7 (IFAL BSI 2026.2)</h1>
        
        <div class="badge-container">
            <span id="lmStatus" class="status-badge">Verificando...</span>
            <span class="badge-offline">✈ 100% Offline (Modo Avião)</span>
        </div>

        <section class="lm-connection">
            <input type="text" id="lmUrl" value="http://127.0.0.1:3007" placeholder="URL do LM Local">
            <button id="checkLmBtn">Verificar Conectividade</button>
        </section>
    </div>
</header>

<main class="container">
    
    <section id="telemetry-section" class="card">
        <h2>Monitoramento de Hardware em Tempo Real</h2>
        <div class="telemetry-grid">
            <div class="tel-card"><div class="tel-label">GPU (Uso)</div><div class="tel-val" id="telGpuUtil">--%</div><div class="tel-sub" id="telGpuName">Detectando...</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barGpu"></div></div></div>
            <div class="tel-card"><div class="tel-label">VRAM (GPU)</div><div class="tel-val" id="telVram">-- MiB</div><div class="tel-sub" id="telVramPct">--%</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barVram"></div></div></div>
            <div class="tel-card"><div class="tel-label">Temp GPU</div><div class="tel-val" id="telTemp">-- °C</div><div class="tel-sub" id="telPower">-- W</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barTemp"></div></div></div>
            <div class="tel-card"><div class="tel-label">CPU (Uso)</div><div class="tel-val" id="telCpu">--%</div><div class="tel-sub" id="telCpuCores">-- threads</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barCpu"></div></div></div>
            <div class="tel-card"><div class="tel-label">Memória RAM</div><div class="tel-val" id="telRam">-- GB</div><div class="tel-sub" id="telRamPct">--%</div><div class="tel-bar-bg"><div class="tel-bar-fill" id="barRam"></div></div></div>
        </div>
    </section>

    <!-- 1. Consultor Section -->
    <section id="consultor-section" class="card">
        <h2>Consultor de LLMs Locais</h2>
        
        <div class="quick-actions">
            <button class="quick-btn" data-prompt="Compare performance e uso de memória entre modelos rodando em GPU vs CPU (ex: Ollama, LM Studio).">1. GPU vs CPU em LLMs locais</button>
            <button class="quick-btn" data-prompt="Explique o fluxo de dados desde o Disco até a VRAM da GPU (Disco->RAM->PCIe->VRAM) e gargalos potenciais.">2. Caminho dos dados Disco->RAM->PCIe->VRAM->GPU</button>
            <button class="quick-btn" data-prompt="Descreva os sintomas de estouro de VRAM, o conceito de Swap em GPUs (CPU RAM) e como mitigar isso.">3. Estouro de VRAM e Swap</button>
        </div>

        <textarea id="promptInput" rows="5" placeholder="Digite sua consulta sobre ARQC aqui..."></textarea>
        
        <div class="chat-controls">
            <button id="sendBtn">Enviar Consulta</button>
            <button id="clearBtn">Limpar Chat</button>
        </div>

        <div id="chatOutput" class="chat-container"></div>

        <div class="metrics-row">
            <span id="metricTtft">TTFT: -</span>
            <span id="metricTps">TPS: -</span>
            <span id="metricTokens">Tokens/s: -</span>
            <span id="metricTime">Tempo Total: -</span>
        </div>
    </section>

    <!-- 2. Hardware Section -->
    <section id="hardware-section" class="card">
        <h2>Simulador de Capacidade (VRAM)</h2>
        
        <form id="calcForm">
            <div class="row col">
                <label for="calcParams">Parâmetros (B):</label>
                <input type="number" id="calcParams" value="4" step="0.1">
            </div>

            <div class="row col">
                <label for="calcQuant">Precisão:</label>
                <select id="calcQuant">
                    <option value="4">FP16 (4 bits)</option>
                    <option value="8">INT8 (8 bits)</option>
                    <option value="16" selected>BF16/FP16 (16 bits)</option>
                </select>
            </div>

            <div class="row col">
                <label for="calcVram">VRAM Disponível (GB):</label>
                <input type="number" id="calcVram" value="6" step="0.1">
            </div>

            <div class="row col">
                <label for="calcBand">Largura de Banda PCIe (GB/s):</label>
                <input type="number" id="calcBand" value="192" step="0.1">
            </div>

            <button id="calcBtn">Calcular Capacidade</button>
        </form>

        <div id="calcResult"></div>
    </section>

    <!-- 3. Converter Section -->
    <section id="converter-section" class="card">
        <h2>Conversor de Bits (Decimal/Binário/Hex)</h2>
        
        <div class="converter-grid">
            <input type="number" id="convDec" placeholder="Decimal">
            <input type="text" id="convBin" readonly placeholder="Binário">
            <input type="text" id="convHex" readonly placeholder="Hexadecimal">
            
            <button class="quick-btn" onclick="convertNumbers()">Converter Agora</button>
        </div>
    </section>

    <!-- 4. History Section -->
    <section id="history-section" class="card">
        <h2>Histórico e Requisitos</h2>
        
        <div id="historyList"></div>
        
        <hr>
        
        <h3>Requisitos do Sistema (Time 7)</h3>
        <ul class="requirements-list">
            <li><strong>Modo Avião:</strong> Operação offline total, sem dependência de internet.</li>
            <li><strong>Hardware Base:</strong> Qwen 3.5 4B + RTX 3050 6GB (Simulado).</li>
            <li><strong>Limitações:</strong> Simulação de gargalos de VRAM e latência PCIe.</li>
        </ul>

        <button id="clearHistoryBtn">Limpar Histórico</button>
    </section>

</main>

<footer>
    IFAL BSI 2026.2 - Time 7
</footer>

</body>
</html>
```

## `app/style.css`

```css
/* Reset e Variáveis */
:root {
    --bg-color: #0b1120;
    --card-bg: #111827;
    --border-color: #334155;
    --accent-cyan: #38bdf8;
    --accent-green: #22c55e;
    --accent-red: #ef4444;
    --text-primary: #f1f5f9;
    --text-secondary: #9ca3af;
    
    /* Cores de Botões e Inputs */
    --input-bg: #0f172a;
    --btn-bg: #1e293b;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    background-color: var(--bg-color);
    color: var(--text-primary);
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
}

/* --- Header e Badges --- */
#main-header {
    background-color: var(--card-bg);
    border-bottom: 1px solid var(--border-color);
    padding: 20px;
    text-align: center;
    position: relative;
}

.badge-container, .status-badge, .badge-offline, .lm-connection {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: var(--input-bg);
    border: 1px solid var(--border-color);
    color: var(--accent-cyan);
    padding: 4px 8px;
    font-size: 0.85rem;
    border-radius: 6px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* --- Inputs e Textareas --- */
#lmUrl, input[type="text"], input[type="number"], select, textarea {
    background-color: var(--input-bg);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    padding: 8px 10px;
    font-size: 1rem;
    width: 100%;
    border-radius: 6px;
    transition: all 0.2s ease;
}

#lmUrl {
    min-width: 195px;
}

input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: var(--accent-cyan);
    box-shadow: 0 0 8px rgba(56, 189, 248, 0.2);
}

/* --- Botões Gerais e Específicos --- */
#checkLmBtn, #clearBtn {
    background-color: var(--btn-bg);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    padding: 8px 14px;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    border-radius: 6px;
}

#checkLmBtn:hover, #clearBtn:hover {
    background-color: var(--accent-cyan);
    color: var(--bg-color);
    border-color: var(--accent-cyan);
}

/* --- Layout Principal e Cards --- */
main.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

section.card {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 24px;
    margin-bottom: 24px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
}

/* --- Chat Interface --- */
.quick-actions {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    overflow-x: auto;
    padding-bottom: 5px;
}

.quick-btn {
    background-color: var(--btn-bg);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    padding: 8px 16px;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;
    border-radius: 4px;
}

.quick-btn:hover {
    background-color: var(--accent-cyan);
    color: var(--bg-color);
}

#promptInput {
    width: 100%;
    resize: vertical;
    min-height: 80px;
    margin-bottom: 20px;
}

.chat-controls {
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid var(--border-color);
    padding-top: 15px;
    margin-top: 20px;
}

#sendBtn {
    background-color: var(--accent-cyan);
    color: var(--bg-color);
    font-weight: bold;
    border: none;
    padding: 10px 24px;
    border-radius: 6px;
    cursor: pointer;
}

#sendBtn:hover {
    opacity: 0.9;
}

/* --- Chat Output --- */
#chatOutput.chat-container {
    background-color: var(--bg-color); /* Mesma cor do body para contraste ou #1e293b */
    border-radius: 8px;
    padding: 20px;
    min-height: 400px;
    max-height: 60vh;
    overflow-y: auto;
    margin-bottom: 20px;
}

#chatOutput.chat-container::-webkit-scrollbar {
    width: 8px;
}

#chatOutput.chat-container::-webkit-scrollbar-thumb {
    background-color: var(--border-color);
    border-radius: 4px;
}

/* --- Métricas e Cálculos --- */
.metrics-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
}

#metricTtft, #metricTps, #metricTokens, #metricTime {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    padding: 15px;
    text-align: center;
    border-radius: 6px;
}

#metricTtft h3, #metricTps h3, #metricTokens h3, #metricTime h3 {
    font-size: 0.8rem;
    color: var(--text-secondary);
    margin-bottom: 5px;
}

#metricTtft .value, #metricTps .value, #metricTokens .value, #metricTime .value {
    font-size: 1.2rem;
    font-weight: bold;
    color: var(--accent-cyan);
}

/* --- Formulário de Cálculo e Conversor --- */
#calcForm {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    align-items: center;
}

.row, .col {
    width: 100%;
    padding: 0 5px;
}

#calcBtn {
    background-color: var(--btn-bg);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
    padding: 8px 20px;
    font-weight: bold;
    cursor: pointer;
    border-radius: 6px;
}

#calcResult {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    padding: 20px;
    font-size: 1.5rem;
    text-align: center;
    margin-bottom: 30px;
    border-radius: 8px;
}

.converter-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

#convDec, #convBin, #convHex {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    padding: 15px;
    border-radius: 6px;
}

/* --- Histórico e Footer --- */
#historyList {
    list-style-type: none;
    margin-top: 20px;
    max-height: 300px;
    overflow-y: auto;
}

#historyList li {
    background-color: var(--card-bg);
    border-bottom: 1px solid var(--border-color);
    padding: 10px;
    margin-bottom: 5px;
    border-radius: 4px;
    font-size: 0.9rem;
}

#clearHistoryBtn {
    background-color: var(--btn-bg);
    color: var(--accent-red);
    border: 1px solid var(--border-color);
    padding: 6px 12px;
    margin-top: 15px;
    cursor: pointer;
    border-radius: 4px;
}

#clearHistoryBtn:hover {
    background-color: rgba(239, 68, 68, 0.2);
}

.requirements-list {
    list-style-type: none;
    margin-top: 15px;
    padding-left: 10px;
}

.requirements-list li {
    position: relative;
    padding-left: 20px;
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 8px;
}

.requirements-list li::before {
    content: "•";
    color: var(--accent-cyan);
    position: absolute;
    left: 0;
}

footer {
    background-color: var(--card-bg);
    border-top: 1px solid var(--border-color);
    text-align: center;
    padding: 20px;
    margin-top: 40px;
    color: var(--text-secondary);
    font-size: 0.9rem;
}

/* Responsividade básica */
@media (max-width: 768px) {
    .metrics-row {
        grid-template-columns: 1fr;
    }
    
    #calcForm {
        flex-direction: column;
        align-items: stretch;
    }
    
    #lmUrl {
        width: 100%;
    }
}
```

## `app/telemetry.css`

```css
.telemetry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.tel-card {
  background-color: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  padding: 12px 14px;
}

.tel-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: #94a3b8;
  letter-spacing: 0.04em;
}

.tel-val {
  font-size: 1.45rem;
  font-weight: 700;
  color: #f1f5f9;
  margin: 4px 0 2px;
}

.tel-sub {
  font-size: 0.78rem;
  color: #94a3b8;
}

.tel-bar-bg {
  height: 7px;
  background-color: #1e293b;
  border-radius: 999px;
  overflow: hidden;
  margin-top: 8px;
}

.tel-bar-fill {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  transition: width 0.3s ease;
}

/* Cores das barras */
#barGpu { background-color: #38bdf8; }
#barVram { background-color: #a855f7; }
#barTemp { background-color: #f59e0b; }
#barCpu { background-color: #22c55e; }
#barRam { background-color: #f43f5e; }
```

## `app/app.js`

```javascript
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
```

## `app/telemetry.js`

```javascript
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
```

