# Roadmap do SONORA

Sem datas de entrega fixadas pela instituição; o escopo pode mudar após revisão e testes com participantes.

## Fase 0 — Concepção e documentação

- [x] Definir problema e objetivos provisórios.
- [x] Definir PWA como formato de entrega.
- [x] Levantar requisitos e riscos de acessibilidade.
- [x] Registrar tecnologias e referências oficiais.
- [ ] Conferir estudos acadêmicos e alinhar o método com a instituição.

## Fase 1 — Base do protótipo

- [x] Estruturar React, TypeScript e Vite (código proposto, sujeito a teste).
- [x] Criar análise e visualização de áudio local.
- [x] Implementar preferências de forma/cor/movimento.
- [x] Adicionar manifest e service worker.
- [x] Gerar ícones PNG 192/512 e verificar dimensões em produção.
- [x] Versionar service worker, fallback offline e exclusão de mídia local.
- [x] Executar build, testes Node e smoke Playwright Chromium no CI.
- [ ] Conferir instalação em dispositivos reais.

## Fase 1.1 — Personalização visual

- [x] Implementar tema claro/escuro/sistema com persistência.
- [x] Criar sete paletas e seis visualizações sobre os indicadores existentes.
- [x] Registrar PRODUCT.md e DESIGN.md para revisão de design.
- [x] Incluir testes unitários para preferências e tema.
- [x] Cobrir seleção via teclado, movimento reduzido e larguras 320/375/768/1440 em Chromium.
- [x] Executar detector oficial Impeccable no código; inspeção renderizada permanece informativa.
- [ ] Medir contraste, testar leitores de tela e validar em dispositivos reais.

## Fase 2 — Acessibilidade e experiência (implementada; homologação pendente)

- [ ] Medir contraste, percorrer interface por teclado e leitor de tela.
- [ ] Avaliar tecnologias de suporte e navegadores.
- [ ] Revisar mapeamentos visuais com participantes da comunidade.
- [x] Melhorar explicações textuais dos indicadores, legenda, controles e modo educativo.
- [ ] Aperfeiçoar pulso rítmico apenas se a pesquisa justificar.

## Fase 3 — Avaliação acadêmica

- [ ] Delimitar amostra e procedimentos de consentimento.
- [ ] Aplicar tarefas com participantes conforme orientação institucional.
- [ ] Analisar resultados, limitações e oportunidades.
- [ ] Redigir relatório final e citar fontes verificadas.

## Fase 4 — SONORA v0.2 (três PRs em revisão)

- [x] PR #6 — análise de áudio, volume e retenção de picos; branch `feat/sonora-v02-audio`.
- [x] PR #7 — seleção acessível, modo imersivo, legenda e guia; branch `feat/sonora-v02-experience`.
- [x] PR #8 — PWA, testes de navegador, CI e documentação; branch `feat/sonora-v02-quality`.
- [ ] Revisar CI e homologação manual antes de merge; nenhum PR foi mesclado ou publicado.
