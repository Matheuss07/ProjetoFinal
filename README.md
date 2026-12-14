# Projeto Final ARQC — Time 7 (IFAL BSI 2026.2)

**Consultor & Simulador Offline de Arquitetura de Computadores + Monitor de Hardware em Tempo Real**

Aplicação construída **100% pelo modelo local `qwen3.5-4b@q4_k_m`** rodando offline no **LM Studio** (Modo Avião), com registro completo de todos os **29 prompts**, erros corrigidos em cada iteração e telemetria real de hardware (GPU, VRAM, Temperatura, Potência, CPU e RAM).

## O que a aplicação faz (100% Offline / Modo Avião)
1. **Monitoramento de Hardware em Tempo Real:** exibe e atualiza a cada 1,2 s o uso da **GPU (%)**, **VRAM (MiB e %)**, **Temperatura (°C)**, **Potência (W)**, **CPU (%)** e **RAM (GB e %)**.
2. **Consultor Offline de ARQC:** chat conectado ao LM Studio local com *streaming* em tempo real e métricas de **TTFT**, **tokens/s**, total de tokens e histórico salvo no navegador.
3. **Simulador de Capacidade (VRAM & Largura de Banda):** estima o tamanho de modelos em 4/8/16 bits, verifica se cabe na VRAM e calcula o teto teórico de tokens/s.
4. **Conversor Binário / Decimal / Hexadecimal:** conversão instantânea para apoio nos estudos de ARQC.

## Médias de Consumo de Hardware Durante a Construção (29 Prompts)

- **Máquina:** NVIDIA GeForce RTX 3050 6GB Laptop GPU (6 GB VRAM) • 13th Gen Intel(R) Core(TM) i5-13450HX (16 threads) • 23.69 GB RAM
- **Velocidade média:** **46.62 tok/s** | **TTFT médio:** **874.62 ms** | **Total gerado:** 55807 tokens em 1225.3 s
- **GPU:** média **89.64%** (pico **100.0%**) | **VRAM:** pico **4276.0 / 6144 MiB (69.6%)**
- **Temperatura da GPU:** média **71.81 °C** (pico **78.0 °C**, **89.8 W**)
- **CPU:** média **34.28%** (pico **62.1%**) | **RAM:** média **83.87%** (pico **21.8 / 23.69 GB**)

## Como Executar (Modo Avião)
1. Abra o **LM Studio**, carregue `qwen3.5-4b@q4_k_m` e inicie o **Local Server** na porta `1234`.
2. Execute `abrir_aplicacao.bat` (ou rode `node app/servidor_local.js`) e acesse `http://127.0.0.1:3007`.

## Estrutura do Repositório
```text
.
├── README.md                          # Visão geral e médias de consumo
├── PROMPTS_E_TELEMETRIA.md            # Todos os 29 prompts, motivos, erros corrigidos e consumo de hardware
├── TUDO_EM_UM_CONSULTA.md             # Arquivo único com prompts + telemetria + todo o código da aplicação
├── abrir_aplicacao.bat                # Atalho de 1 clique para rodar offline na porta 3007
├── app/                               # Código 100% gerado pelo Qwen 3.5 4B
│   ├── servidor_local.js              # Servidor HTTP + proxy anti-CORS + /api/telemetry
│   ├── index.html                     # Interface principal com 5 cards de hardware
│   ├── style.css                      # Tema escuro principal
│   ├── telemetry.css                  # Estilos dos cards e barras de telemetria
│   ├── app.js                         # Chat streaming, calculadora, conversor e histórico
│   └── telemetry.js                   # Atualização contínua da telemetria a cada 1,2 s
└── dados/                             # Dados brutos e planilha datada para slides
    ├── 2026-12-13_telemetria_slides.csv
    └── 2026-12-13_telemetria_completa.json
```
