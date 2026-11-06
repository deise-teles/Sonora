# Arquitetura proposta

## Componentes

- **React:** componentes e controles de interface.
- **TypeScript:** contratos de dados e prevenção de algumas classes de erro.
- **Vite:** servidor de desenvolvimento e geração de arquivos estáticos.
- **Web Audio API:** `AudioContext` e `AnalyserNode` recebem dados da mídia local.
- **Canvas 2D:** representação de intensidade e distribuição de energia do sinal.
- **Manifest + Service Worker nativos:** interface instalável em plataformas compatíveis e cache de recursos estáticos, sem extensão PWA de terceiros.
- **localStorage:** armazena apenas escolhas visuais, nunca os dados da música.

## Fluxo dos dados

Arquivo local → URL temporária em memória (Blob URL) → elemento HTML de áudio → MediaElementAudioSourceNode → AnalyserNode → destino de áudio. A análise extrai amostras temporais e espectrais e utiliza essas medidas para desenhar no Canvas. As informações essenciais também têm rótulos e indicadores em texto.

## O que cada indicador significa

- **Intensidade:** valor RMS aproximado das amostras de áudio, normalizado para a interface; não é medição de decibéis físicos.
- **Graves/médios/agudos:** médias aproximadas dos valores espectrais em intervalos pré-definidos em hertz. Não identificam instrumentos.
- **Pico:** subida relativa de energia detectada por uma heurística simples com limiar e intervalo de espera. Não corresponde necessariamente a uma batida musical e não mede BPM.

## Segurança e privacidade

O arquivo é referenciado por `URL.createObjectURL`, não transmitido a backend. A URL é revogada ao trocar de música ou desmontar o componente. Não executar scripts recebidos do arquivo. O service worker só armazena o HTML/JS/CSS/manifest/ícone da própria aplicação. Sem persistência de música.

## Offline

Na instalação do service worker após abrir o site online, ele armazena o HTML e descobre os assets de build referidos no HTML. Navegações usam a interface em cache se a rede falhar. O primeiro acesso ainda requer rede e o browser pode descartar cache. Instalação varia por plataforma; validar com navegador e dispositivo reais. O cache **não** inclui músicas locais selecionadas.

## Limitações de protótipo

A heurística de picos é apenas ilustrativa. É necessário validar desempenho, armazenamento, tratamento de grandes arquivos, suporte a formatos de áudio e critérios WCAG em dispositivos reais. O uso de SVG como único ícone inicial pode limitar prompts de instalação em alguns navegadores; gerar PNG 192/512 é prioridade seguinte.
