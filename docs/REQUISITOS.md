# Requisitos e escopo do MVP

**Status:** proposta inicial, sujeita a revisão participativa.

| Código | Requisito funcional | Critério mínimo |
| --- | --- | --- |
| RF-01 | Carregar arquivo local | Aceitar arquivos de áudio reconhecidos pelo navegador e explicar falhas |
| RF-02 | Reproduzir e pausar | Controle acionável por teclado e identificável por texto |
| RF-03 | Amplitude RMS | Mostrar escala relativa de 0–100, sem alegar volume percebido ou energia física |
| RF-04 | Bandas | Exibir magnitude espectral relativa em 20–250, 250–2.000 e 2.000–8.000 Hz; respeitar Nyquist |
| RF-05 | Picos | Reter eventos breves entre atualizações; indicar heurística, sem prometer batida/BPM |
| RF-06 | Personalização | Tema claro/escuro/sistema, sete paletas, seis formas, movimento e persistência local |
| RF-07 | Controle visual | Pausar animação independentemente do áudio, inclusive no modo imersivo |
| RF-08 | Acessibilidade | Foco, rótulos, estados sem cor isolada, valores textuais, movimento reduzido e legenda |
| RF-09 | Privacidade | Não enviar o arquivo, salvar música em cache ou coletar telemetria no MVP |
| RF-10 | PWA | Manifest, ícones PNG 192/512 e shell offline após o primeiro acesso, quando compatível |
| RF-11 | Saída de áudio | Volume 0–100% e mute independentes da análise do sinal |
| RF-12 | Modo imersivo | Fullscreen quando suportado, fallback expandido, legenda controlável e saída por botão/Escape |
| RF-13 | Aprendizado | Guia passo a passo sem dependência de áudio ou afirmações universais |
| RF-14 | Qualidade | Testes de unidade, PWA e navegador Chromium executados em PR e main |

## Não funcionais

- **RNF-01:** interface adaptável a telas móveis e desktop.
- **RNF-02:** execução local da análise do áudio, sem infraestrutura externa.
- **RNF-03:** minimizar movimentos intensos e flashes; nenhum efeito estroboscópico proposital.
- **RNF-04:** distinguir indicação estimada de medições ou classificações validadas.
- **RNF-05:** documentar bibliotecas, limitações e procedimentos de teste.
- **RNF-06:** prever tratamento para formatos inválidos, arquivo extenso e reprodução bloqueada.

## Fora do MVP

Reconhecimento de instrumentos, emoções, BPM confiável, inteligência artificial, contas, servidor, streaming comercial, microfone, sincronização de arquivos entre dispositivos e vibração.

## Aceite de uma primeira demonstração

1. Abrir interface e selecionar uma música local autorizada.
2. Reproduzir e ver alterações de amplitude e faixas de frequência.
3. Mudar a forma, paleta, tema e intensidade das animações, incluindo opções com movimento reduzido.
4. Pausar o visual, manter áudio tocando e retomar quando desejado.
5. Recarregar e observar preferências mantidas quando o armazenamento local permitir.
6. Demonstrar o cache do **aplicativo**, explicando que arquivos musicais não ficam disponíveis após fechar a página.
