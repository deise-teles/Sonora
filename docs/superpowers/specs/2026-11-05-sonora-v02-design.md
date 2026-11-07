# SONORA v0.2 — design

## Intenção

Evoluir o protótipo acadêmico para que a análise local do sinal, suas representações e seus controles sejam mais confiáveis e acessíveis, sem sugerir que medidas aproximadas reconheçam batidas, emoções, instrumentos ou uma experiência universal. Público e contexto seguem os documentados em `PRODUCT.md`, `DESIGN.md` e `docs/PROPOSTA-ACADEMICA.md`.

## Objetivos

- Reter picos estimados entre amostras e atualizações da interface; separar tempo de detecção e apresentação.
- Analisar antes do controle de ganho para manter indicadores ao silenciar ou reduzir volume.
- Explicar escalas e bandas sem chamá-las de energia física calibrada; testar funções matemáticas com sinais conhecidos.
- Preservar as seis formas, sete paletas, temas e preferências legadas.
- Acrescentar modo imersivo, legenda persistente e modo educativo que não dependa de audição.
- Melhorar ícones, atualização/offline do shell, CI e documentação, sem armazenar arquivos de áudio.
- Registrar limites de automação e manter testes participativos como trabalho futuro sujeito às regras éticas da instituição.

## Não objetivos e anti objetivos

- Não reconhecer BPM, batidas musicais, emoções, instrumentos ou preferências do público sem evidência.
- Não enviar áudio ou salvá-lo automaticamente para uso offline.
- Não trocar React, TypeScript, Vite, Web Audio API ou Canvas sem evidência de que as APIs atuais sejam insuficientes.
- Não declarar conformidade WCAG nem eficácia assistiva sem validação adequada.
- Não coletar dados de pesquisa ou inventar participantes, entrevistas, medições ou resultados.

## Restrições

- Português brasileiro; comentários em português em algoritmos e decisões não triviais.
- Compatibilidade com `sonora:preferencias:v1` e tolerância a armazenamento inválido.
- Sem dependência nova, salvo necessidade demonstrada e documentação de versão, licença e referência.
- Três branches/PRs encadeados: `feat/sonora-v02-audio`, `feat/sonora-v02-experience`, `feat/sonora-v02-quality`.
- Nenhum merge ou deploy automático.

## Abordagens consideradas

1. Reescrever o aplicativo e adotar framework de visualização/PWA: rejeitada porque duplicaria capacidades existentes e elevaria risco de regressão.
2. Incrementar a arquitetura existente, separar matemática pura, inserir ganho após o analisador e aprimorar os controles nativos: escolhida por ser suficiente para os critérios e preservar compatibilidade.
3. Fazer primeiro apenas correções do áudio e adiar experiência/PWA: menor risco imediato, mas não satisfaz os três marcos definidos. A execução mantém a ordem de dependência em três PRs encadeados.

## Arquitetura escolhida

O fluxo será elemento de áudio → fonte de mídia → `AnalyserNode` → `GainNode` → destino. As medidas são obtidas antes do ganho. Funções puras convertem amostras e bins em valores finitos de escala de interface; um acumulador mantém eventos de pico por um período visual documentado e é limpo ao trocar arquivo. O React consulta o acumulador no relógio de apresentação sem alterar o instante de detecção.

Os seletores continuam controles nativos com nome, amostra textual e visual. A experiência imersiva usa Fullscreen API com alternativa expandida. A legenda e o modo educativo permanecem fora do Canvas e disponíveis sem reprodução audível. O service worker usa uma versão de cache explícita, remove versões antigas e guarda apenas recursos da interface.

## Entregas

### PR 1 — áudio

Funções matemáticas puras e testes com silêncio, senos, sinais compostos, amostras fora do limite, frequências acima da Nyquist; histórico de picos com tempo de detecção e retenção; grafo com ganho independente; volume/silêncio; reinício e transições de troca, pausa, busca e retomada.

### PR 2 — experiência

Modo imersivo/expandido com escape; legenda persistente; seletores compreensíveis das sete paletas e seis formas; passo a passo opcional “Entenda a música”; estados acessíveis, movimento reduzido, controles pausáveis e testes dos modos de Canvas com contexto determinístico.

### PR 3 — qualidade

Ícones PNG 192/512; cache versionado e estratégia de atualização; `package-lock.json`, `npm ci`, Node documentado; CI em PRs e main com testes, TypeScript, build, artefatos PWA, detector Impeccable e navegador quando estável; documentação acadêmica, técnica, de acessibilidade, referências verificadas e limites reais.

## Decisões deixadas ao implementador

- Retenção do marcador de pico e limiares serão definidos no código/documentação após observar a cadência de amostragem existente; não serão apresentados como batidas.
- Volume padrão será 100%, sem persistir o nível para evitar surpreender o usuário na sessão seguinte; “silenciar” usará ganho zero e não interromperá análise.
- Exemplos educativos serão gráficos determinísticos de sinais matemáticos, sem emitir tons.
- A verificação de navegador será bloqueante apenas se reproduzível no ambiente do CI; limitações serão registradas sem mascarar falhas críticas.

## Fora da evidência atual

Não há avaliação com usuários nem homologação manual nesta execução. Contraste, leitores de tela, layouts em 320/375/768/1440 px, navegadores e instalação real devem ser registrados como pendentes se não forem de fato testados.
