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
