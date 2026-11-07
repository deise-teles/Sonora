# SONORA — Contexto do produto

## Público e propósito

O SONORA é um protótipo acadêmico de exploração visual de características
mensuráveis da música para pessoas surdas ou com perda auditiva. O público
não é homogêneo. O aplicativo não substitui a experiência auditiva nem
declara eficácia assistiva antes da avaliação participativa.

## O que o usuário quer realizar

1. Selecionar uma música local de forma privada.
2. Reproduzir o áudio e explorar intensidade e distribuição de frequências.
3. Escolher visualização, paleta, tema e movimento sem exigir audição.
4. Entender o que cada gráfico representa por rótulos textuais.
5. Pausar ou reduzir efeitos visuais independentemente do áudio.
6. Silenciar ou reduzir a saída audível sem perder a análise visual.
7. Consultar a legenda e aprender conceitos de frequência e amplitude sem depender de som.
8. Expandir a visualização e sair dela por controle conhecido.

## Jornada principal da versão 0.2

1. Abrir o app e entender que a análise ocorre localmente.
2. Selecionar um arquivo compatível e escolher se deseja ouvi-lo.
3. Explorar os controles de volume, tema, paleta, forma e movimento.
4. Ler métricas e legenda como escalas relativas, sem interpretações universais.
5. Opcionalmente abrir “Entenda a música” e navegar/encerrar as etapas.
6. Instalar o shell para uso offline após a visita online, sem armazenar a música.

## Regras e não objetivos

- Português do Brasil como idioma principal.
- Privacidade local: sem upload, sem analytics, sem contas no MVP.
- Não associar cores ou formas a emoções e instrumentos.
- Evitar flashes, respeitar movimento reduzido e manter navegação por teclado.
- Não usar bibliotecas desnecessárias para efeitos gráficos.
- Não afirmar conformidade WCAG ou eficácia sem testes.
- Registrar decisões, algoritmos, limitações e fontes de bibliotecas.

## Critérios de sucesso de implementação da versão 0.2

Controle de saída independente do analisador; picos retidos entre atualizações;
indicadores descritos com precisão; sete paletas e seis formas; legenda textual;
modo imersivo com rota de saída; guia sem áudio; shell PWA instalado sem cache de
música; testes unitários e e2e reproduzíveis. Isso mede implementação, não eficácia
assistiva nem conclusão de conformidade WCAG.
