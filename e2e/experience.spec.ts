import { expect, test } from "@playwright/test";

function createToneWav(durationSeconds = 3): Buffer {
  const sampleRate = 44_100;
  const sampleCount = sampleRate * durationSeconds;
  const data = Buffer.alloc(sampleCount * 2);
  for (let index = 0; index < sampleCount; index += 1) {
    const value = Math.round(Math.sin((2 * Math.PI * 440 * index) / sampleRate) * 0.6 * 32767);
    data.writeInt16LE(value, index * 2);
  }
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

test("paletas e formas têm estado anunciado e seguem operáveis por teclado", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText(/Escolha um arquivo para visualizar/)).toBeVisible();
  await expect(page.getByText("music experience")).toHaveCount(0);
  const personalize = page.locator(".personalize-disclosure");
  await expect(page.locator("#palette-list")).toBeHidden();
  await personalize.locator(":scope > summary").click();
  await expect(personalize.locator("#control-heading")).toBeVisible();
  const nativeChoices = page.getByText("Usar lista nativa");
  await expect(nativeChoices).toHaveCount(2);
  await expect(page.locator("#palette-list")).toBeHidden();
  await nativeChoices.first().click();
  await expect(page.locator("#palette-list")).toBeVisible();

  const ocean = page.getByRole("button", { name: "Oceano" });
  await expect(ocean).toHaveAttribute("aria-pressed", "true");
  const sunset = page.getByRole("button", { name: "Pôr do sol" });
  await sunset.focus();
  await page.keyboard.press("Enter");
  await expect(sunset).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#palette-list")).toBeVisible();
  await expect(page.locator("#palette-list")).toHaveValue("sunset");

  const bars = page.getByRole("button", { name: "Barras de frequência" });
  await bars.click();
  await expect(bars).toHaveAttribute("aria-pressed", "true");
  await page.locator(".visual-choice-group").nth(1).locator("details summary").click();
  await expect(page.locator("#shape-list")).toBeVisible();
  await expect(page.locator("#shape-list")).toHaveValue("bars");
});

test("guia educativo navega por etapas e Escape devolve o foco", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Entenda a música" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Etapa 1 de 6")).toBeVisible();
  await expect(page.getByRole("button", { name: "Anterior" })).toBeDisabled();
  await page.getByRole("button", { name: "Próxima etapa" }).click();
  await expect(page.getByText("Etapa 2 de 6")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Entenda a música" })).toBeFocused();
});

test("modo imersivo alternativo mantém pausa e legenda e sai por Escape", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, "fullscreenEnabled", { configurable: true, value: false });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Modo imersivo" }).click();
  await expect(page.locator(".stage-card")).toHaveClass(/immersive-expanded/);
  await page.getByRole("button", { name: "Ocultar legenda" }).click();
  await expect(page.getByRole("region", { name: "Legenda da visualização" })).toHaveCount(0);
  await page.locator(".stage-actions").getByRole("button", { name: "Pausar visualização" }).click();
  await expect(page.getByText("Visual pausado")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".stage-card")).not.toHaveClass(/immersive-expanded/);
  await expect(page.getByRole("button", { name: "Modo imersivo" })).toBeVisible();
});

test("Fullscreen API oferece saída por Escape nos navegadores compatíveis", async ({ page }) => {
  await page.goto("/");
  const supported = await page.evaluate(() => document.fullscreenEnabled &&
    typeof document.documentElement.requestFullscreen === "function");
  test.skip(!supported, "Fullscreen API indisponível neste navegador");
  await page.getByRole("button", { name: "Modo imersivo" }).click();
  await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true);
  await expect(page.getByRole("button", { name: "Sair do modo imersivo" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(false);
  await expect(page.getByRole("button", { name: "Modo imersivo" })).toBeVisible();
});

test("volume de saída zero não impede análise do áudio local", async ({ page }) => {
  await page.goto("/");
  await page.locator(".personalize-disclosure > summary").click();
  await page.locator("#audio-file").setInputFiles({
    name: "tom-sintetico.wav", mimeType: "audio/wav", buffer: createToneWav(),
  });
  const volume = page.getByRole("slider", { name: /Volume de saída/ });
  await volume.focus();
  await page.keyboard.press("Home");
  await expect(page.getByText("Volume de saída: 0%", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Reproduzir" }).click();
  await expect(page.getByText("Reproduzindo e analisando")).toBeVisible();
  await expect.poll(async () => Number(await page.getByRole("progressbar", { name: "Intensidade" })
    .getAttribute("value")), { timeout: 2_000 }).toBeGreaterThan(0);
  const bars = page.getByRole("button", { name: "Barras de frequência" });
  await bars.click();
  await expect(bars).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Pausar áudio" })).toBeVisible();
  await page.getByRole("complementary").getByRole("button", { name: "Pausar visualização" }).click();
  await expect(page.getByText("Visual pausado")).toBeVisible();
  await expect(page.getByRole("button", { name: "Pausar áudio" })).toBeVisible();
  await page.getByRole("complementary").getByRole("button", { name: "Retomar visualização" }).click();
  await page.getByRole("button", { name: "Pausar áudio" }).click();
});

test("arquivo inválido recebe mensagem de recuperação", async ({ page }) => {
  await page.goto("/");
  await page.locator("#audio-file").setInputFiles({
    name: "documento.txt", mimeType: "text/plain", buffer: Buffer.from("não é áudio"),
  });
  await expect(page.getByRole("alert")).toContainText("Selecione um arquivo de áudio compatível");
});

test("redução de movimento do navegador inicia o controle na posição mínima", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator(".personalize-disclosure > summary").click();
  await expect(page.getByRole("checkbox", { name: "Reduzir movimento" })).toBeChecked();
});

test("shell instalado abre em navegação offline e não guarda mídia selecionada", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
    .toBe(true);
  const cacheEntries = await page.evaluate(async () => {
    const names = await caches.keys();
    const keys = await Promise.all(names.map(async (name) =>
      (await caches.open(name)).keys().then((requests) => requests.map((request) => request.url))));
    return { names, keys: keys.flat() };
  });
  expect(cacheEntries.names).toContain("sonora-app-shell-v2");
  expect(cacheEntries.keys.some((url) => /\.(mp3|wav|ogg|m4a)(?:$|\?)/i.test(url))).toBe(false);
  await context.setOffline(true);
  await page.goto("/?offline-verification=1");
  await expect(page).toHaveTitle(/SONORA/);
  await expect(page.getByRole("button", { name: "Modo imersivo" })).toBeVisible();
});

test("layouts estreitos não geram rolagem horizontal", async ({ page }) => {
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, `largura ${width}px`).toBe(false);
  }
});
