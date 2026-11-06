# Arquitetura do SONORA

## Componentes

- **React:** componentes e controles de interface.
- **TypeScript:** contratos de dados e prevenção de algumas classes de erro.
- **Vite:** servidor de desenvolvimento e geração de arquivos estáticos.
- **Web Audio API:** `AudioContext`, `AnalyserNode` e `GainNode` recebem e encaminham dados da mídia local.
- **Canvas 2D:** representação visual de amplitude e distribuição espectral relativa.
- **Manifest + Service Worker nativos:** interface instalável em plataformas compatíveis e cache de recursos estáticos, sem extensão PWA de terceiros.
- **localStorage:** armazena apenas escolhas visuais, nunca os dados da música.
- **Playwright:** dependência apenas de desenvolvimento para testes de navegador Chromium; não entra no build do app.

## Fluxo dos dados

Arquivo local → URL temporária em memória (Blob URL) → elemento HTML de áudio → `MediaElementAudioSourceNode` → `AnalyserNode` → `GainNode` → saída. O analisador recebe o sinal antes do ganho de saída. Silenciar ou definir ganho zero afeta a saída audível, mas não os dados de análise. O `AnalyserNode` lê amostras temporais PCM em `Float32Array` e dados espectrais em `Uint8Array`; o Canvas e os indicadores HTML usam essas medidas. Os indicadores não dependem do Canvas para serem compreendidos.

## O que cada indicador significa

- **Intensidade:** RMS (`sqrt(média(amostra²))`) da janela temporal PCM, limitada a amostras em `[-1, 1]`. A interface exibe `min(100, round(RMS × 145))`. É uma escala de apresentação relativa, não nível de pressão sonora, decibéis calibrados ou energia física.
- **Graves, médios e agudos:** médias dos bytes de `getByteFrequencyData()` nos intervalos 20–250 Hz, 250–2.000 Hz e 2.000–8.000 Hz, respectivamente, divididas por 255 e convertidas para 0–100. Os bytes representam a escala de decibéis definida por `AnalyserNode.minDecibels=-100` e `maxDecibels=-30`; portanto, o resultado é uma representação espectral relativa, não energia física. `smoothingTimeConstant=0.72` suaviza a saída espectral entre quadros.
- **Resolução e taxa de amostragem:** a resolução é `sampleRate / fftSize` Hz por bin. A análise inclui somente bins abaixo da frequência de Nyquist (`sampleRate / 2`) e dentro do limite superior exclusivo da banda. Em taxas abaixo de 16 kHz, a banda aguda não cobre toda a faixa declarada; bins inexistentes não são extrapolados.
- **Picos estimados:** em cada amostra, RMS precisa exceder 0,10 e também `max(0,12, 1,5 × linha de base RMS anterior)`. A linha de base é média exponencial `0,92 × anterior + 0,08 × RMS atual`; há intervalo mínimo de 320 ms entre eventos. O registro retém instantes de detecção por 1.000 ms para que a atualização textual de 250 ms não perca eventos curtos. A janela de retenção só muda a apresentação. Isso não reconhece batidas, não calcula BPM e pode omitir ou sinalizar transientes conforme o material e a taxa de quadros.

Os percentuais servem para comparar visualmente os valores dentro desta interface. Eles não são comparáveis como medidas calibradas entre dispositivos, arquivos ou aplicações.

## Ciclo de reprodução e estado

- Trocar arquivo limpa a linha de base e os picos retidos.
- Buscar para outra posição limpa os picos e a linha de base para não levar eventos de um trecho para outro.
- Pausar o áudio congela os últimos valores na interface; ao retomar, a análise recomeça sem inventar eventos durante a pausa.
- Pausar a visualização congela a pintura e a apresentação textual, enquanto o analisador continua acompanhando o áudio para manter a linha de base. A saída audível segue independente.
- O controle de volume inicializa em 100%, varia de 0 a 100%, oferece silenciar/reativar sem mudar o valor escolhido e não persiste entre sessões.

## Segurança e privacidade

O arquivo é referenciado por `URL.createObjectURL`, não transmitido a backend. A URL é revogada ao trocar de música ou desmontar o componente. Não executar scripts recebidos do arquivo. O service worker só armazena recursos estáticos da própria aplicação. Sem persistência de música.

## Offline

O service worker `sonora-app-shell-v2` precacheia o HTML, manifest, ícones SVG/PNG e assets hashados descobertos no HTML. As navegações usam rede primeiro e `index.html` em cache como fallback. Assets estáticos usam cache-first após o precache. Na ativação, remove somente caches antigos com prefixo `sonora-app-shell-`; caches de outros apps e o prefixo reservado `sonora-audio-` são preservados. O worker ignora origem externa, `blob:` e caminhos que não sejam shell ou `/assets/`; música local nunca entra no cache. O primeiro acesso requer rede e o navegador pode descartar cache. Os testes exercitam instalação, atualização, fallback offline, filtro de áudio e distribuição final.

## Interface e atualização do Canvas

O React mantém controles e descrições textuais; `requestAnimationFrame` atualiza Canvas. O intervalo de movimento reduzido limita repintura e congela a fase decorativa sem remover valores. `VisualControls` mantém botões de prévia e selects sincronizados com as mesmas preferências; `VisualLegend` descreve escalas; `LearningGuide` usa desenhos determinísticos que não produzem áudio. O modo imersivo usa Fullscreen API com fallback CSS e saída explícita/Escape.

O build é estático. `npm ci` instala o lockfile; CI roda testes Node, build, verificação de assets, detector Impeccable e testes e2e Playwright. A inspeção visual renderizada do Impeccable é informativa pela instabilidade já observada em inicialização do navegador interno; Playwright é bloqueante.

Para expor o servidor de desenvolvimento a um túnel confiável, Vite aceita a variável `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` (lista separada por vírgulas). O repositório não fixa host de túnel nem define `allowedHosts: true`.

## Limitações de protótipo

A heurística de picos é apenas ilustrativa e não foi validada contra gêneros ou percepção humana. Formatos suportados variam por navegador. A análise usa amostras PCM produzidas pelo navegador para a mídia decodificada, não compara loudness entre codecs nem compensa equalização, canais ou masterização. É necessário validar comportamento, instalação, contraste, leitores de tela e critérios WCAG em dispositivos reais; consulte `docs/ACESSIBILIDADE-E-TESTES.md`.
