# Acessibilidade e plano de testes

**Status:** critérios definidos, execução e validação com participantes pendentes.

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

## Avaliação participativa

Recrutar participantes surdos ou com perda auditiva conforme procedimentos institucionais. Registrar consentimento, preferências linguísticas e necessidades de comunicação. Solicitar autorização específica para coletar dados e não presumir consenso sobre representações visuais. Não publicar informações pessoais no GitHub.
