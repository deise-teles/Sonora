import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const SOURCE = await readFile(new URL("../public/sw.js", import.meta.url), "utf8");

/** Executa os eventos do worker com caches e rede simulados sem persistir arquivos. */
function createWorker(initialCaches = []) {
  const handlers = new Map();
  const values = new Map(initialCaches.map((name) => [name, new Map()]));
  const cacheStorage = {
    async open(name) {
      if (!values.has(name)) values.set(name, new Map());
      const entries = values.get(name);
      return {
        async put(key, response) { entries.set(String(key), response); },
        async match(key) { return entries.get(String(key)) ?? null; },
      };
    },
    async keys() { return [...values.keys()]; },
    async delete(name) { return values.delete(name); },
  };
  const self = {
    location: new URL("https://sonora.example/"),
    addEventListener(type, callback) { handlers.set(type, callback); },
    skipWaiting: async () => {},
    clients: { claim: async () => {} },
  };
  let offline = false;
  const fetch = async (input) => {
    if (offline) throw new TypeError("rede indisponível");
    const path = typeof input === "string" ? input : input.url;
    if (path.endsWith("/index.html")) {
      return new Response('<script src="/assets/app-abc.js"></script><link href="/assets/app-abc.css">');
    }
    return new Response(`asset:${path}`);
  };
  vm.runInNewContext(SOURCE, { self, caches: cacheStorage, fetch, URL, Response, Promise });
  return {
    values,
    cacheStorage,
    setOffline(value) { offline = value; },
    async dispatch(type, fields = {}) {
      let pending;
      let response;
      handlers.get(type)({
        ...fields,
        waitUntil(value) { pending = value; },
        respondWith(value) { response = Promise.resolve(value); },
      });
      await pending;
      return response ? response : undefined;
    },
  };
}

test("instala shell versionado e inclui os dois ícones rasterizados", async () => {
  const worker = createWorker();
  await worker.dispatch("install");
  assert.deepEqual([...worker.values.keys()], ["sonora-app-shell-v2"]);
  const cache = worker.values.get("sonora-app-shell-v2");
  assert.ok(cache.has("/icon-192.png"));
  assert.ok(cache.has("/icon-512.png"));
  assert.ok(cache.has("/assets/app-abc.js"));
});

test("ativação remove versões anteriores do SONORA e preserva caches alheios", async () => {
  const worker = createWorker(["sonora-app-shell-v1", "outra-aplicacao-v1", "sonora-audio-v1"]);
  await worker.dispatch("install");
  await worker.dispatch("activate");
  assert.deepEqual([...worker.values.keys()].sort(), [
    "outra-aplicacao-v1", "sonora-app-shell-v2", "sonora-audio-v1",
  ]);
});

test("navegação offline retorna o shell previamente instalado", async () => {
  const worker = createWorker();
  await worker.dispatch("install");
  const cache = worker.values.get("sonora-app-shell-v2");
  cache.set("/index.html", new Response("shell offline"));
  worker.setOffline(true);
  const responsePromise = await worker.dispatch("fetch", {
    request: { method: "GET", mode: "navigate", url: "https://sonora.example/" },
  });
  assert.equal(await (await responsePromise).text(), "shell offline");
});

test("worker não intercepta mídia local, arquivos de áudio ou origens externas", async () => {
  const worker = createWorker();
  for (const url of [
    "https://sonora.example/track.mp3",
    "blob:https://sonora.example/local-audio",
    "https://cdn.example/track.mp3",
  ]) {
    const response = await worker.dispatch("fetch", {
      request: { method: "GET", mode: "cors", url },
    });
    assert.equal(response, undefined, `${url} não deve ser interceptado`);
  }
});
