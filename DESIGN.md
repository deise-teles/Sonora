# SONORA — Sistema visual

**Modalidade:** Operar (controles) + Experienciar (palco de visualização).
**Status:** diretrizes aplicadas à interface. Detector Impeccable executado
no GitHub Actions; validação manual com usuários e dispositivos pendente.

## Direção

Uma interface de estudo musical de alta legibilidade, com bastante espaço
para o palco visual. O palco em azul-marinho permanece estável nos dois
temas para manter visíveis as sete paletas. Tema não modifica os dados
de áudio nem o significado dos indicadores.

## Temas e tokens

Valores canônicos: `src/styles.css`.
- `--page`: plano de fundo.
- `--surface`: área dos controles e métricas.
- `--text`, `--muted`, `--quiet`: hierarquia textual.
- `--border`: divisão sem excesso de cartões.
- `--accent`, `--accent-strong`, `--accent-soft`: ações e destaque.
- `--focus`: anel de foco visível.
- `--error-bg`, `--error-text`: erros legíveis.

Temas: sistema, claro, escuro. Armazenamento local: chave
`sonora:preferencias:v1`, compatível com dados de versões anteriores.
Modo sistema acompanha `prefers-color-scheme`.

## Paletas do Canvas

Oceano, Pôr do sol, Monocromático, Aurora, Brasa, Tropical e Elétrica.
Cada paleta contém três cores, respectivamente vinculadas aos indicadores
grave, médio e agudo. Não pressupor associações emocionais universais.
O rótulo textual acompanha a amostra de cor.

## Visualizações

- Círculos concêntricos: raio/espessura respondem às bandas.
- Barras: altura responde à energia da respectiva banda.
- Ondas: amplitude reage aos valores amostrados.
- Espectro radial: comprimentos das linhas reagem às bandas.
- Constelação de pontos: distâncias e tamanhos mudam com a energia.
- Faixas fluidas: curvas sobrepostas reagem às bandas.

Movimento é decorativo. Valor zero não oculta os dados. Com
`reducedMotion`, não há avanço de fase e a renderização é limitada
a cerca de um quadro por segundo, preservando leitura dos indicadores.

## Componentes e comportamento

- Cabeçalho: marca SVG, seletor de tema e contexto acadêmico.
- Palco: arquivo local, player e a visualização corrente.
- Personalização: controles nativos para paleta, forma, movimento e pausa.
- Paletas e formas: botões com prévia, nome e estado `aria-pressed`, sincronizados com listas nativas.
- Legenda permanente: texto, faixa em Hz e valor para graves, médios, agudos, amplitude RMS e picos.
- Modo imersivo: Fullscreen API com alternativa expandida, botão de saída, pausa visual e legenda opcional.
- Guia “Entenda a música”: seis etapas, diagramas matemáticos sem áudio e navegação sequencial.
- Métricas: nomes e descrições textuais para todos os valores, independentes do Canvas.
- Foco visível, mensagens de erro claras, touch e teclado.
- Mobile: fluxo em coluna; desktop: palco ao lado das configurações.
- Evitar elementos que poluam a hierarquia e animações decorativas dispersas.

## Verificação antes do merge

1. `npm test` e `npm run build`.
2. Capturas em 375 px, 768 px e 1440 px, nos dois temas.
3. Contraste de textos ≥ 4,5:1, foco e navegação por teclado.
4. Sem movimentos excessivos, com e sem `prefers-reduced-motion`.
5. MP3/WAV local, pausa, seek e persistência das preferências.
6. Teste de leitor de tela e registro no documento de acessibilidade.
7. Playwright em Chromium: paletas/formas por teclado, guia e foco, saída imersiva,
   WAV local com ganho zero, arquivo inválido, movimento reduzido, viewport e offline.

## Impeccable

Diretrizes de design consultadas em
https://impeccable.style/ e
https://github.com/pbakaus/impeccable .
Detector CLI 4.8.0 executado localmente nesta branch no código (`[]`); CI mantém
o scan de código bloqueante e o scan renderizado informativo pela instabilidade
de inicialização observada do navegador interno. Os testes de interface Playwright
são bloqueantes e passaram em Playwright 1.65.0 com Chromium 158.0.8127.18
na imagem oficial; captura de viewport é evidência emulada, não de dispositivo físico.
Para ativar o skill e hooks do Codex localmente, instale com
`npx impeccable install`, depois utilize `$impeccable init`,
`$impeccable audit` e `$impeccable polish` conforme a versão disponível.
Os hooks locais ainda não foram instalados.

Não substituir avaliação com usuários por avaliações de ferramenta. Nenhum contraste
foi certificado por medição nem foi declarado atendimento WCAG; confira
`docs/ACESSIBILIDADE-E-TESTES.md`.
