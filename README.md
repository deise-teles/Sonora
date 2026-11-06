# SONORA 🎵 | Música além do som

**Projeto acadêmico em Tecnologia e Acessibilidade** · responsável acadêmica: Deise Teles · estágio: protótipo experimental.

O SONORA é um PWA (Progressive Web App) que representa características mensuráveis de um arquivo de áudio por meio de visuais dinâmicos e personalizáveis. O projeto investiga possibilidades de exploração musical por pessoas surdas ou com perda auditiva, sem afirmar que a experiência visual substitui ouvir música ou que os significados das representações são universais.

> **Importante:** o protótipo não é uma tecnologia assistiva clinicamente validada. A avaliação com participantes do público-alvo está prevista e a metodologia precisa ser aprovada conforme as orientações da instituição.

## Objetivos iniciais

- Abrir um arquivo de música local e reproduzi-lo no dispositivo.
- Representar intensidade, distribuição de frequências e **picos estimados de energia** visualmente.
- Permitir personalizar cores, formas e intensidade do movimento, com opção de pausa visual.
- Ser acessível por teclado, respeitar preferências de movimento reduzido e fornecer alternativas textuais.
- Oferecer experiência instalável/offline para a **interface** quando o navegador permitir; músicas selecionadas não são salvas no cache.
- Processar o arquivo localmente, sem upload automático e sem servidor no MVP.

## Executar localmente

Pré-requisitos: Node.js 22.12+ (ou versão compatível com a versão do Vite escolhida) e npm.

1. Instale as dependências: `npm install`
2. Inicie o servidor: `npm run dev`
3. Abra a URL indicada pelo terminal, selecione um arquivo e pressione **Reproduzir**.
4. Para gerar a versão de produção: `npm run build` e `npm run preview`.

A instalação PWA varia por navegador/dispositivo e normalmente requer HTTPS ou localhost. Verificações manuais e compatibilidade ainda são pendentes.

## Estrutura

| Local | Conteúdo |
| --- | --- |
| `src/` | interface React, análise de áudio Web Audio API e desenho Canvas |
| `public/` | manifest, ícone vetorial e service worker |
| `docs/PROPOSTA-ACADEMICA.md` | problema, hipótese, objetivos e método |
| `docs/REQUISITOS.md` | escopo, requisitos funcionais e não funcionais |
| `docs/ARQUITETURA.md` | desenho técnico e limites do processamento |
| `docs/ACESSIBILIDADE-E-TESTES.md` | critérios, plano de avaliação e pendências |
| `docs/REFERENCIAS.md` | documentação oficial, justificativas e fontes a verificar |
| `docs/DECISOES.md` | histórico das decisões de arquitetura |
| `docs/ROADMAP.md` | etapas e critérios de aceite |

## Transparência acadêmica

O código está comentado em português nos pontos em que descreve decisões, algoritmos, limitações e comportamentos não triviais. Bibliotecas e APIs têm referências oficiais no documento de referências; isso **não** substitui fundamentação científica. Todo resultado da pesquisa, especialmente sobre preferências da comunidade surda, dependerá de coleta e avaliação reais. Deve-se declarar a participação de ferramentas de IA conforme as regras da instituição.

## Personalização e revisão de interface

O aplicativo permite tema claro, escuro ou seguir o dispositivo; sete
paletas (Oceano, Pôr do sol, Monocromático, Aurora, Brasa, Tropical,
Elétrica) e seis visualizações (círculos, barras, ondas, radial,
constelação e faixas). As preferências são salvas localmente, quando
o navegador permitir. O palco visual permanece escuro para favorecer
o contraste das cores.

Os critérios de design estão em `PRODUCT.md` e `DESIGN.md`, baseados
nas orientações oficiais do [Impeccable](https://impeccable.style/).
Para executar a ferramenta no Codex, instale-a no projeto com
`npx impeccable install` e siga a documentação oficial.
O detector CLI 4.8.0 é executado no GitHub Actions, incluindo inspeção
da página renderizada em viewport mobile. Os hooks do Codex precisam de
instalação local; testes participativos e manuais de acessibilidade
permanecem pendentes.
Testes de preferências: `npm test`.

## Direitos e licença

Consulte a licença existente no arquivo LICENSE. Use apenas áudios próprios, licenciados ou para os quais você tenha autorização de uso. O projeto **não** distribui obras musicais de terceiros.
