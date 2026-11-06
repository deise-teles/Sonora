# Requisitos e escopo do MVP

**Status:** proposta inicial, sujeita a revisão participativa.

| Código | Requisito funcional | Critério mínimo |
| --- | --- | --- |
| RF-01 | Carregar arquivo local | Aceitar arquivos de áudio reconhecidos pelo navegador e explicar falhas |
| RF-02 | Reproduzir e pausar | Controle acionável por teclado e identificável por texto |
| RF-03 | Intensidade | Mostrar variações aproximadas de amplitude ao longo da reprodução |
| RF-04 | Frequências | Exibir energia em bandas baixa, média e alta, sem rotular instrumentos |
| RF-05 | Picos | Mostrar indicação aproximada de picos de energia, sem prometer BPM |
| RF-06 | Personalização | Tema claro/escuro/sistema, sete paletas, seis formas, movimento e persistência local |
| RF-07 | Controle visual | Pausar animação independentemente do áudio |
| RF-08 | Acessibilidade | Foco, rótulos, opção de movimento reduzido, legenda textual |
| RF-09 | Privacidade | Não enviar o arquivo para servidor ou coletar telemetria no MVP |
| RF-10 | PWA | Manifest e abertura da interface offline após o primeiro acesso, quando compatível |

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
