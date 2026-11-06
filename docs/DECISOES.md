# Registro de decisões técnicas (ADR simplificado)

## D-001 — PWA sem backend no MVP

- **Data:** 05/11/2026
- **Estado:** aprovado para prototipação
- **Motivo:** demonstrável em navegador, desktop e celular, sem exigir conta ou equipamento especial.
- **Consequência:** recursos offline só após instalação de cache; suporte varia por dispositivo.

## D-002 — React, TypeScript e Vite

- **Data:** 05/11/2026
- **Estado:** adotado para o protótipo
- **Motivo:** separar interface, visualização e análise com código tipado.
- **Consequência:** dependências de build e documentação das respectivas versões.

## D-003 — Web Audio + Canvas, sem IA

- **Data:** 05/11/2026
- **Estado:** adotado para o protótipo
- **Motivo:** APIs nativas permitem extrair medidas do áudio local e representá-las.
- **Risco:** espectro não identifica instrumentos; picos estimados não representam BPM confiável.

## D-004 — Cache restrito a interface

- **Data:** 05/11/2026
- **Estado:** adotado
- **Motivo:** privacidade e ausência de requisitos para guardar arquivos de áudio.
- **Consequência:** usuário precisa reabrir um arquivo após reiniciar o aplicativo.

## D-005 — Acessibilidade desde o primeiro protótipo

- **Data:** 05/11/2026
- **Estado:** adotado
- **Motivo:** não tratar a comunidade surda como público uniforme.
- **Consequência:** textos claros, controles independentes do áudio, sem flashes, movimento reduzido e posterior validação participativa.

## D-007 — Temas e ampliação visual com rastreabilidade

- **Data:** 05/11/2026
- **Estado:** proposto na branch de evolução; sujeito à revisão.
- **Decisão:** temas claro, escuro e sistema usam tokens CSS sem alterar a análise.
- **Visualização:** sete paletas e seis formas compartilham os mesmos indicadores;
  o palco permanece escuro para contraste consistente das cores.
- **Acessibilidade:** movimento reduzido elimina deslocamento decorativo sem esconder valores.
- **Design:** PRODUCT.md e DESIGN.md documentam contexto e critérios associados
  às diretrizes do Impeccable. O detector automático ainda precisa ser executado.
- **Testes:** preferência local validada automaticamente; revisão visual e acessível pendente.

## D-006 — Transparência de apoio por IA

- **Data:** 05/11/2026
- **Estado:** adotado
- **Motivo:** rastreabilidade e integridade acadêmica.
- **Consequência:** documentar uso de IA conforme exigências institucionais, preservar revisão e autoria humana.

## D-008 — Analisar antes do ganho de saída

- **Data:** 05/11/2026
- **Estado:** adotado para v0.2
- **Decisão:** conectar o `AnalyserNode` a um `GainNode` e o ganho à saída; ler a forma de onda com `getFloatTimeDomainData`.
- **Motivo:** volume zero não deve apagar a visualização; amostras float evitam quantização desnecessária da forma de onda.
- **Consequência:** mute e volume não persistem; a experiência depende do suporte moderno à Web Audio API. Referências e limites em `docs/ARQUITETURA.md`.

## D-009 — Separar instante do pico e tempo de apresentação

- **Data:** 05/11/2026
- **Estado:** adotado para v0.2
- **Decisão:** registrar os instantes detectados numa janela móvel de 1.000 ms e atualizar os textos a cada 250 ms.
- **Motivo:** eventos breves não devem desaparecer entre amostras e renders.
- **Consequência:** a contagem é uma heurística exploratória; os limiares (RMS 0,10; referência absoluta 0,12; razão 1,5; intervalo 320 ms) podem omitir transientes e não descrevem batidas.

## D-010 — Percentuais são escalas de interface

- **Data:** 05/11/2026
- **Estado:** adotado para v0.2
- **Decisão:** descrever RMS como amplitude e bandas como magnitudes da escala do `AnalyserNode`, não como energia física.
- **Motivo:** os dados são normalizados para apresentação e dependem da escala dB do analisador e da taxa de amostragem.
- **Consequência:** não comparar os números como medições calibradas entre dispositivos ou arquivos.

## D-011 — Cache offline versionado somente para a interface

- **Data:** 05/11/2026
- **Estado:** adotado para v0.2
- **Decisão:** versionar o shell em `sonora-app-shell-v2`, pré-carregar arquivos de interface e ícones e remover caches antigos somente com o prefixo `sonora-app-shell-`.
- **Motivo:** permitir atualizar a interface offline sem reter áudio do usuário nem apagar caches de outros aplicativos.
- **Consequência:** o shell requer uma primeira visita online; navegadores podem remover o cache e suporte de instalação varia.

## D-012 — Playwright para regressão de interface em Chromium

- **Data:** 05/11/2026
- **Estado:** adotado para CI v0.2
- **Decisão:** adicionar `@playwright/test` 1.65.0, licença Apache-2.0, com browser Chromium e cenários pequenos para interação real.
- **Motivo:** os testes Node não cobrem foco, teclado, modo imersivo, PWA instalado nem análise em navegador.
- **Alternativas consideradas:** manter apenas testes unitários ou criar uma camada de DOM simulada; ambas deixariam lacunas de browser e a camada simulada teria custo de manutenção semelhante.
- **Consequência:** CI baixa Chromium e leva mais tempo; o pacote é só de desenvolvimento. Referência oficial em `docs/REFERENCIAS.md`.

## D-013 — Hosts adicionais do Vite são opt-in por variável

- **Data:** 05/11/2026
- **Estado:** adotado para v0.2
- **Decisão:** remover o domínio fixo de túnel e manter a proteção padrão de host do Vite; permitir exceções temporárias por `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`.
- **Motivo:** não vincular o repositório a um túnel expirável nem desativar a validação de host.
- **Consequência:** cada ambiente que usa túnel declara seu host confiável em tempo de execução.

## D-014 — Modo imersivo com saída e fallback

- **Data:** 05/11/2026
- **Estado:** adotado para v0.2
- **Decisão:** usar Fullscreen API quando disponível e classe CSS expandida como fallback, mantendo botão explícito de saída e Escape.
- **Motivo:** ampliar o palco sem prender o usuário nem esconder permanentemente player e legenda.
- **Consequência:** modo expandido permanece dentro da página quando a API está ausente ou bloqueada.

## D-015 — Personalização como etapa opcional

- **Data:** 06/11/2026
- **Estado:** adotado após critique Impeccable para v0.2
- **Decisão:** manter paletas e formas visíveis quando o usuário abre Personalizar, mas recolher esse painel por padrão e revelar listas nativas sob demanda.
- **Motivo:** reduzir escolhas antes da primeira reprodução sem remover opções, navegação por teclado ou controles nativos.
- **Consequência:** a página inicial destaca a visualização e o player; quem deseja ajustar a experiência abre o disclosure nativo.
