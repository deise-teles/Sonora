# SONORA | Música além do som

**Projeto acadêmico em Tecnologia e Acessibilidade** · responsável acadêmica: Deise Teles · estágio: protótipo experimental.

O SONORA é um PWA (Progressive Web App) que representa características mensuráveis de um arquivo de áudio por meio de visuais dinâmicos e personalizáveis. O projeto investiga possibilidades de exploração musical por pessoas surdas ou com perda auditiva, sem afirmar que a experiência visual substitui ouvir música ou que os significados das representações são universais.

> **Importante:** o protótipo não é uma tecnologia assistiva clinicamente validada. A avaliação com participantes do público-alvo está prevista e a metodologia precisa ser aprovada conforme as orientações da instituição.

## Recursos da versão 0.2

- Abrir um arquivo de música local e reproduzi-lo no dispositivo.
- Analisar amplitude RMS e magnitudes espectrais relativas; picos são estimativas e não batidas ou BPM.
- Controlar saída de áudio de 0 a 100% ou silenciá-la sem interromper a análise.
- Personalizar tema, sete paletas, seis formas e movimento; pausar a visualização separadamente.
- Explorar uma legenda textual, um modo imersivo e o guia opcional **Entenda a música**.
- Usar os controles por teclado e consultar valores textuais equivalentes ao Canvas.
- Instalar a interface e abrir seu shell offline após o primeiro acesso, em navegadores compatíveis.
- Processar arquivos selecionados localmente; eles não são enviados nem guardados no cache ou entre sessões.

## Executar localmente

Pré-requisitos: Node.js 22.12+ e npm. A versão fica fixada no CI.

1. Instale as dependências: `npm ci`
2. Inicie o servidor: `npm run dev`
3. Abra a URL indicada pelo terminal, selecione um arquivo e pressione **Reproduzir**.
4. Para gerar e inspecionar a versão de produção: `npm run build`, `npm run verify:pwa` e `npm run preview`.

### Testes

- `npm test`: testes matemáticos, áudio, preferências, visualizações e cache.
- `npm run build`: verificação TypeScript e build Vite.
- `npm run verify:pwa`: confere arquivos de produção, manifest e dimensões PNG.
- `npx playwright install --with-deps chromium && npm run test:e2e`: testes de navegador em Chromium.

O CI executa esses comandos com `npm ci`; o Impeccable 4.8.0 verifica o código de interface.

A instalação PWA varia por navegador/dispositivo e normalmente requer HTTPS ou localhost. Abra o SONORA online uma vez para guardar o shell; use a ação de instalação oferecida pelo navegador. O cache contém apenas a interface e seus assets. O navegador pode remover dados offline por pressão de armazenamento.

## Estrutura

| Local | Conteúdo |
| --- | --- |
| `src/` | interface React, análise de áudio Web Audio API e desenho Canvas |
| `public/` | manifest, ícones SVG/PNG e service worker versionado |
| `docs/PROPOSTA-ACADEMICA.md` | problema, hipótese, objetivos e método |
| `docs/REQUISITOS.md` | escopo, requisitos funcionais e não funcionais |
| `docs/ARQUITETURA.md` | desenho técnico e limites do processamento |
| `docs/ACESSIBILIDADE-E-TESTES.md` | critérios, plano de avaliação e pendências |
| `docs/REFERENCIAS.md` | documentação oficial, justificativas e fontes a verificar |
| `docs/DECISOES.md` | histórico das decisões de arquitetura |
| `docs/ROADMAP.md` | etapas e critérios de aceite |

## Transparência acadêmica

O código está comentado em português nos pontos em que descreve decisões, algoritmos, limitações e comportamentos não triviais. Bibliotecas e APIs têm referências oficiais no documento de referências; isso **não** substitui fundamentação científica. Todo resultado da pesquisa, especialmente sobre preferências da comunidade surda, dependerá de coleta e avaliação reais. Deve-se declarar a participação de ferramentas de IA conforme as regras da instituição.

Esta evolução contou com assistência de IA para leitura, implementação, testes e documentação; revisão humana e declaração institucional continuam necessárias. Não foram realizadas entrevistas, coletas de dados ou testes com participantes nesta entrega.

## Limitações e privacidade

Os valores de 0 a 100 são escalas visuais relativas, não medições acústicas calibradas. A heurística de picos pode omitir ou sinalizar transientes; não identifica batidas, BPM, instrumentos ou emoções. Formatos de áudio dependem do navegador. A interface ainda não foi homologada para WCAG 2.2, leitores de tela, navegadores/dispositivos físicos ou por participantes. Consulte `docs/ACESSIBILIDADE-E-TESTES.md` antes de uma demonstração formal.

## Personalização e revisão de interface

O aplicativo permite tema claro, escuro ou seguir o dispositivo; sete
paletas e seis visualizações. As preferências visuais ficam no
`localStorage`, quando disponível; volume e música não são persistidos.

Os critérios de design estão em `PRODUCT.md` e `DESIGN.md`, baseados
nas orientações oficiais do [Impeccable](https://impeccable.style/).
Para executar a ferramenta no Codex, instale-a no projeto com
`npx impeccable install` e siga a documentação oficial.
O detector CLI 4.8.0 é executado no GitHub Actions. A inspeção renderizada
do Impeccable é informativa por histórico de instabilidade de inicialização
do navegador do detector; os testes Playwright são bloqueantes. A execução
local desta versão passou em Playwright 1.65.0/Chromium 158.0.8127.18; contrastes medidos, leitores
de tela e testes participativos permanecem pendentes.

## Direitos e licença

A licença do código é MIT (consulte `LICENSE`). Use apenas áudios próprios, licenciados ou para os quais você tenha autorização de uso. O projeto **não** distribui obras musicais de terceiros.
