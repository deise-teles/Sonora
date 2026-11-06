# Acessibilidade e plano de testes

**Status:** critérios definidos; automação Chromium e testes unitários executados; validação manual, leitores de tela, dispositivos físicos e participantes pendentes.

## Princípios aplicados ao protótipo

- Todos os controles com rótulo textual, foco visível e operação por teclado.
- Contraste de texto e controles pensado para interface escura; conformidade depende de medição.
- Animações **sem** alternância rápida de branco/preto ou flash; cores estáveis e mudanças progressivas.
- Respeito à preferência do sistema por movimento reduzido no primeiro uso.
- Controle explícito de pausar o visual sem parar o áudio.
- Indicadores de intensidade, faixas e pico também representados em texto; Canvas não é o único meio de entendimento.
- Estados e erros explicados em português; mudanças contínuas não geram anúncios a cada quadro para leitores de tela.
- Controles acessíveis em touch e teclado, sem ações exclusivas por gesto.
- Preferências de cor e forma não devem impor emoções ou associações culturais universalizadas.

## WCAG 2.2 relevantes para investigar

- 1.1.1 Conteúdo Não Textual;
- 1.3.1 Informações e Relações;
- 1.4.3 Contraste (Mínimo);
- 2.1.1 Teclado;
- 2.2.2 Colocar em Pausa, Parar, Ocultar;
- 2.3.1 Três Flashes ou Abaixo do Limite;
- 2.4.7 Foco Visível;
- 4.1.2 Nome, Função, Valor.

**Atenção:** listar critérios não significa alegar conformidade. A tradução brasileira e a versão original estão citadas em REFERENCIAS.md.

## Casos de teste manuais

As opções de cor e forma devem ser testadas também no modo claro, sem
depender apenas de diferenças cromáticas para explicar os indicadores.
O palco permanece escuro nos dois temas para manter as cores visíveis.

| ID | Cenário | Resultado esperado | Situação |
| --- | --- | --- | --- |
| T-01 | Navegação só por teclado | Tab, espaço e enter operam controles | Pendente |
| T-02 | Arquivo MP3/WAV suportado | Reprodução e valores visuais variam | Pendente |
| T-03 | Arquivo inválido | Mensagem de erro compreensível | Pendente |
| T-04 | Movimento reduzido no SO | Efeitos abrem reduzidos | Pendente |
| T-05 | Pausar só o visual | Música segue e animação congela | Pendente |
| T-06 | Preferências | Persistem ao recarregar | Pendente |
| T-07 | Sem rede após primeiro uso | Interface abre em navegador compatível | Pendente |
| T-08 | Mobile e desktop | Sem corte de controles e texto legível | Pendente |
| T-09 | Leitor de tela | Rótulos e estados compreensíveis | Pendente |
| T-10 | Sensibilidade visual | Sem flashes e com possibilidade de pausa | Pendente |
| T-11 | Tema do aplicativo | Claro, escuro e sistema alteram a interface sem mudar o áudio | Pendente |
| T-12 | Paletas e formas | Sete paletas e seis formas operáveis com rótulos e teclado | Pendente |
| T-13 | Movimento zero | Indicadores continuam informativos mesmo sem deslocamento decorativo | Pendente |
| T-14 | Troca de tema | Preferências persistem e acompanham alteração do dispositivo em modo sistema | Pendente |

## Evidência automatizada da versão 0.2

Ambientes separados executados localmente: Node.js 22.23.4/npm 10.9.9 no
contêiner `node:22-alpine` para `npm ci`, unidade, TypeScript/build e verificação
PWA; Node.js 26.13.0/npm 11.20.0 com Playwright 1.65.0 e Chromium 158.0.8127.18
na imagem oficial `mcr.microsoft.com/playwright:v1.65.0-noble` para e2e e captura
emulada. O CI usa runner Ubuntu, Node.js 22.12.0 e instala Chromium com
`npx playwright install --with-deps chromium`; o run #44 passou na sequência
encadeada do PR #8.

| Verificação | Comando | Resultado observado |
| --- | --- | --- |
| Matemática, analisador, preferências, histórico, formas e service worker | `npm test` | 30 testes aprovados em instalação limpa |
| Tipos e build | `npm run build` | Aprovado em instalação limpa; TypeScript sem erros e Vite gerou a distribuição |
| Arquivos PWA, manifest e dimensões PNG | `npm run verify:pwa` | Aprovado; shell, manifest, worker e ícones PNG 192×192/512×512 verificados |
| Interações, estados acessíveis, responsividade e saída sem som | `npm run test:e2e` | 9/9 cenários Playwright aprovados em Chromium; `playwright-report/index.html` gerado para artefato do CI |
| Detector Impeccable no código | `npx --yes impeccable@4.8.0 detect --json src/` | Executado após os ajustes da critique; saída `[]` |
| GitHub Actions no PR #8 | Workflow `Validar SONORA` run #44 | Sucesso; testes, build, PWA, detectores e E2E passaram; relatório Playwright anexado |

Os testes de navegador verificam o painel de personalização recolhido, seletores
via teclado e listas nativas recolhidas, guia e retorno de foco, modo imersivo
alternativo/Escape, análise de um WAV sintético com ganho zero,
Fullscreen API/Escape quando suportada, arquivo inválido, movimento reduzido, cache offline sem música e larguras 320,
375, 768 e 1440 px. São evidências automatizadas em Chromium desktop, não testes
de gestos físicos, Safari/iOS, leitores de tela nem medição de contraste.

## Revisão de interface Impeccable 4.8.0

Duas avaliações independentes foram autorizadas e concluídas em 06/11/2026.
A avaliação visual foi baseada nos componentes e nos estilos; seu autor não
conseguiu iniciar o preview por falta de npm naquele ambiente. A avaliação de
evidências contou os testes declarados e revisou o plano WCAG, mas também não
dispunha de Node ou browser. Separadamente, a equipe renderizou a página em
390×844 e executou o detector Impeccable 4.8.0 no código (saída `[]`) e na
visualização (saída sem achados, código de saída 0).

| Heurística de Nielsen | Nota / 4 |
| --- | ---: |
| Visibilidade do estado | 3 |
| Correspondência com o mundo real | 3 |
| Controle e liberdade | 4 |
| Consistência e padrões | 3 |
| Prevenção de erros | 3 |
| Reconhecimento em vez de memorização | 3 |
| Flexibilidade e eficiência | 3 |
| Estética e minimalismo | 2 |
| Recuperação de erros | 3 |
| Ajuda e documentação | 3 |

A revisão reconheceu como pontos fortes os controles independentes de áudio e
visual, a informação textual paralela às cores e os limites conceituais claros.
O principal risco era apresentar escolhas demais antes da primeira reprodução.
O painel agora é opcional e recolhido por padrão; a instrução inicial explica
como começar, que volume zero mantém a análise e onde encontrar o guia. Também
foram localizados os descritores da marca e reforçada a saída de Escape no
Fullscreen API após a regressão automatizada. Permanecem pendentes avaliação
manual, leitores de tela, contraste, zoom, dispositivos reais e participantes.
As notas são uma heurística de revisão, não uma declaração de conformidade WCAG.

## Pendências manuais antes de homologar

- [ ] Conferir contraste AA de texto, controles e foco em ambos os temas e em estados selecionados.
- [ ] Percorrer toda a interface com teclado, NVDA ou leitor equivalente; verificar nomes, estados e ordem de foco.
- [ ] Testar instalação/offline/atualização em Chrome Android e Safari iOS suportados.
- [ ] Testar arquivos MP3/WAV autorizados e codecs variáveis; sem som e com saída em 0%.
- [ ] Conferir zoom de 200%, orientação móvel, área de toque e navegação real no dispositivo.
- [ ] Realizar avaliação participativa apenas com aprovação institucional, consentimento e plano de dados definidos.

O detector Impeccable é avaliação heurística automatizada. A revisão renderizada
do detector permanece informativa, pois a inicialização do navegador interno teve
instabilidade no CI anterior. Os testes Playwright separados são bloqueantes.
Não afirmar conformidade integral WCAG 2.2 nem eficácia assistiva a partir destes
resultados.

## Avaliação participativa

Recrutar participantes surdos ou com perda auditiva conforme procedimentos institucionais. Registrar consentimento, preferências linguísticas e necessidades de comunicação. Solicitar autorização específica para coletar dados e não presumir consenso sobre representações visuais. Não publicar informações pessoais no GitHub.
