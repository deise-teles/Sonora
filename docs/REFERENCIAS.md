# Referências técnicas e bibliográficas

**Critério:** links oficiais e identificáveis. A lista técnica explica ferramentas; **não** representa revisão bibliográfica de artigos científicos. Antes da entrega acadêmica, revisar a formatação ABNT NBR 6023 vigente e registrar data de acesso.

## Tecnologias da implementação

1. META OPEN SOURCE. **React: documentação oficial**. Disponível em: https://react.dev/ . Finalidade: interface baseada em componentes e estado.
2. MICROSOFT. **TypeScript: documentação oficial**. Disponível em: https://www.typescriptlang.org/docs/ . Finalidade: tipagem e manutenção.
3. VITE. **Getting Started**. Disponível em: https://vite.dev/guide/ . Finalidade: servidor de desenvolvimento e build estático.
4. MOZILLA DEVELOPER NETWORK (MDN). **Web Audio API: Visualizations with Web Audio API**. Disponível em: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Visualizations_with_Web_Audio_API . Finalidade: obtenção de amostras e visualização com `AnalyserNode`.
5. MDN. **Canvas API**. Disponível em: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API . Finalidade: renderização visual 2D.
6. MDN. **Service Worker API**. Disponível em: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API . Finalidade: cache local de recursos estáticos.
7. MDN. **Web Application Manifest**. Disponível em: https://developer.mozilla.org/en-US/docs/Web/Manifest . Finalidade: metadados do aplicativo instalável.
8. MDN. **MediaElementAudioSourceNode**. Disponível em: https://developer.mozilla.org/en-US/docs/Web/API/MediaElementAudioSourceNode . Finalidade: ponte do reprodutor HTML para o processamento de áudio.
9. MDN. **AnalyserNode.getFloatTimeDomainData()**. Disponível em: https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/getFloatTimeDomainData . Finalidade: leitura de amostras PCM em ponto flutuante para calcular RMS de amplitude.
10. MDN. **AnalyserNode.getByteFrequencyData()**. Disponível em: https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/getByteFrequencyData . Finalidade: leitura dos valores em bytes da escala espectral definida pelo analisador.
11. MDN. **AnalyserNode.maxDecibels**. Disponível em: https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/maxDecibels . Finalidade: documentar o limite superior da conversão de resultados FFT em bytes.
12. W3C. **Web Audio API 1.1**. Disponível em: https://www.w3.org/TR/webaudio/ . Finalidade: especificação normativa de `AnalyserNode`, resolução espectral, suavização e métodos de amostragem.
13. MICROSOFT. **Playwright Test: documentação de instalação e CI**. Disponível em: https://playwright.dev/docs/intro e https://playwright.dev/docs/ci . Versão testada: `@playwright/test` 1.65.0; licença Apache-2.0. Finalidade: testes e2e de interações, teclado, reprodução local e service worker em Chromium. É dependência de desenvolvimento; não é enviada ao build. Alternativas consideradas: testes de DOM simulados ou somente testes Node, que não cobrem APIs e foco reais do navegador.
14. VITE. **Server Options — `server.allowedHosts`**. Disponível em: https://vite.dev/config/server-options . Finalidade: documentar a variável opt-in `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`, sem host de túnel fixo ou permissão ampla.

## Diretrizes de acessibilidade

15. WORLD WIDE WEB CONSORTIUM (W3C). **Web Content Accessibility Guidelines (WCAG) 2.2**. Disponível em: https://www.w3.org/TR/WCAG22/ .
16. W3C BRASIL. **Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2: tradução em português**. Disponível em: https://www.w3c.br/traducoes/wcag/wcag22-pt-BR/ .

## Pesquisa acadêmica: levantamento ainda pendente

- Revisar artigos sobre música e experiência surda, visualização interativa do som e co-design/tecnologia assistiva.
- Conferir autoria, ano, periódico/evento, DOI, metodologia e resultados dos trabalhos inicialmente sugeridos (incluindo SonoCraftAR, MUSTEM e Nanayakkara et al.). **Nenhuma referência não verificada é usada como comprovação.**
- Incorporar trabalhos científicos confiáveis à bibliografia apenas após consulta e leitura crítica.
- Registrar como as fontes embasam decisões do produto e da avaliação, evitando citações ornamentais.

## Metodologia de design da interface

17. BAKAUS, Paul. **Impeccable: design vocabulary for agents**.
Disponível em: https://impeccable.style/ e
https://github.com/pbakaus/impeccable .
Finalidade: orientar hierarquia, tokens, responsividade e inspeção de
interface. É recurso metodológico e ferramenta de revisão, não
referência científica sobre surdez nem dependência em tempo de execução.
O pacote oficial CLI 4.8.0 foi instalado no projeto temporariamente para ler
`SKILL.md`, `PRODUCT.md`/`DESIGN.md` e referências de craft; os artefatos
temporários foram removidos. Comando de verificação executado localmente:
`.agents/skills/impeccable/scripts/impeccable detect --json src/` → `[]`.
O CI repete o detector de fonte com `npx --yes impeccable@4.8.0 detect --github src/`.
A documentação de `/audit`, `/critique`, `/polish`, `/adapt` e `/onboard` descreve
fluxos de revisão do agente; não são comandos do binário CLI. A revisão visual
renderizada do detector permanece informativa por instabilidade do navegador
interno já observada. Playwright cobre interações browser em etapa CI bloqueante.
Os hooks locais não foram instalados. Nenhuma dessas ferramentas substitui
contraste medido, revisão manual, usuários ou estudo acadêmico.

## Política de dependências

Qualquer nova biblioteca deverá registrar: nome, licença, versão testada, URL oficial, finalidade, alternativas consideradas e impacto de acessibilidade/privacidade. Pacotes transitivos são documentados pelo arquivo de lock gerado ao instalar dependências.
