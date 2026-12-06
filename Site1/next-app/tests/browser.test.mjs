import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import test from "node:test";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
const axe = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const out = process.env.SESSAO_CAPTURE_DIR;
const recording = process.env.SESSAO_VIDEO_DIR;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const slugs = [
  "o-farol-de-novembro", "a-cidade-entre-nos", "ultima-estacao",
  "orbita-baixa", "mesa-para-dois", "linha-de-fuga",
];

async function preview() {
  if (process.env.SESSAO_URL) return { url: new URL(process.env.SESSAO_URL), close() {} };
  const server = spawn(process.execPath, ["scripts/serve.mjs"], { env: { ...process.env, PORT: "0" } });
  try {
    const url = await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.once("exit", (code) => reject(new Error(`Preview exited with code ${code}`)));
      server.stdout.on("data", (bytes) => {
        const match = bytes.toString().match(/http:\/\/127\.0\.0\.1:\d+[^\s]*/);
        if (match) resolve(new URL(match[0]));
      });
    });
    return { url, close: () => server.kill() };
  } catch (error) {
    server.kill();
    throw error;
  }
}

test("production export, catalogue interactions, keyboard, links and responsive layouts", { timeout: 100000 }, async () => {
  const server = await preview();
  const url = server.url;
  const browser = await chromium.launch({ channel: process.env.SESSAO_BROWSER });
  const address = (path = "") => new URL(path, url).href;
  try {
    const options = { viewport: { width: 1440, height: 1050 }, reducedMotion: "reduce" };
    if (out && recording) options.recordVideo = { dir: recording, size: options.viewport };
    const desktop = await browser.newContext(options);
    const page = await desktop.newPage();
    const video = page.video();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    page.on("response", (response) => { if (response.status() >= 400) errors.push(response.url()); });

    await page.goto(address());
    await page.getByRole("heading", { name: "O que vamos assistir?" }).waitFor();
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "Pular para o conteúdo");
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.id), "conteudo");
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
    const hero = page.getByRole("region", { name: "Títulos em destaque" });
    await page.locator(".hero-image img").evaluate((img) => img.decode());
    if (out) await page.screenshot({ path: join(out, "Sessao-Aberta-desktop.png") });
    if (video) await page.waitForTimeout(1200);
    await hero.getByRole("button", { name: "Próximo destaque" }).click();
    await hero.getByRole("link", { name: "Ver detalhes de A Cidade Entre Nós" }).waitFor();
    await hero.getByRole("button", { name: "Destaque anterior" }).click();
    await hero.getByRole("link", { name: "Ver detalhes de O Farol de Novembro" }).waitFor();
    await page.getByRole("link", { name: "Explorar catálogo" }).click();
    await page.waitForURL(address("catalogo/"));
    await page.getByRole("heading", { name: "Catálogo", exact: true }).waitFor();
    const search = page.getByRole("searchbox", { name: "Buscar título" });
    await search.fill("orbita");
    await page.getByRole("heading", { name: "Órbita Baixa" }).waitFor();
    assert.equal(await page.getByRole("status").textContent(), "1 título");
    await page.getByLabel("Gênero").selectOption("Drama");
    await page.getByRole("heading", { name: "Nenhum título encontrado" }).waitFor();
    await page.getByRole("button", { name: "Limpar filtros" }).click();
    await page.getByRole("heading", { name: "O Farol de Novembro" }).waitFor();
    if (out) {
      await page.locator(".card-image img").first().evaluate((img) => img.decode());
      await page.screenshot({ path: join(out, "Sessao-Aberta-catalogo.png") });
    }

    await page.getByRole("heading", { name: "O Farol de Novembro" }).click();
    await page.waitForURL(address("titulo/o-farol-de-novembro/"));
    await page.getByRole("heading", { level: 1, name: "O Farol de Novembro" }).waitFor();
    assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"),
      "https://davidlopes99.github.io/Desenvolvimento_Web/art/farol.webp");
    if (video) await page.waitForTimeout(1200);
    const save = page.getByRole("button", { name: "Minha lista · O Farol de Novembro" });
    await save.click();
    assert.equal(await save.getAttribute("aria-pressed"), "true");
    await page.getByRole("navigation").getByRole("link", { name: "Minha lista" }).click();
    await page.waitForURL(address("lista/"));
    await page.getByRole("heading", { name: "O Farol de Novembro" }).waitFor();
    if (video) await page.waitForTimeout(1500);
    await page.reload();
    await page.getByRole("heading", { name: "O Farol de Novembro" }).waitFor();

    const tab = await desktop.newPage();
    await tab.goto(address("lista/"));
    await tab.getByRole("button", { name: "Minha lista · O Farol de Novembro" }).click();
    await page.getByRole("heading", { name: "Sua lista está vazia" }).waitFor();
    await tab.evaluate(() => localStorage.setItem("sessao-aberta:watchlist:v1", "{broken"));
    await tab.reload();
    await tab.getByRole("heading", { name: "Sua lista está vazia" }).waitFor();
    await tab.close();
    if (video) await page.waitForTimeout(1100);
    assert.deepEqual(errors, []);
    await desktop.close();
    if (video && out) await video.saveAs(join(out, "Sessao-Aberta-demonstracao.webm"));

    const context = await browser.newContext();
    const mobile = await context.newPage();
    const linkFailures = [];
    const mobileErrors = [];
    mobile.on("pageerror", (error) => mobileErrors.push(error.message));
    mobile.on("console", (message) => { if (message.type() === "error") mobileErrors.push(message.text()); });
    mobile.on("response", (response) => { if (response.status() >= 400) mobileErrors.push(response.url()); });
    const routes = ["", "catalogo/", "filmes/", "series/", "lista/", "sobre/", ...slugs.map((slug) => `titulo/${slug}/`)];
    for (const route of routes) {
      const response = await mobile.goto(address(route));
      assert.equal(response.status(), 200, route);
      assert.equal(await mobile.getByRole("heading", { level: 1 }).count(), 1, route);
    }
    for (const width of [320,390,768,1280,1920]) {
      await mobile.setViewportSize({ width, height: 900 });
      for (const route of ["", "catalogo/", "titulo/o-farol-de-novembro/", "lista/"]) {
        await mobile.goto(address(route));
        assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), width, `${route} at ${width}px`);
      }
      if (width === 390 && out) {
        await mobile.goto(address());
        await mobile.locator(".hero-image img").evaluate((img) => img.decode());
        await mobile.screenshot({ path: join(out, "Sessao-Aberta-mobile.png"), fullPage: true });
      }
    }
    for (const route of ["", "catalogo/", "filmes/", "series/", "lista/", "sobre/"]) {
      await mobile.goto(address(route));
      const links = await mobile.locator("a[href]").evaluateAll((nodes) => [...new Set(nodes.map((node) => node.href))]);
      for (const link of links) {
        const parsed = new URL(link);
        if (parsed.origin !== url.origin || parsed.hash) continue;
        const response = await context.request.head(link);
        if (response.status() >= 400) linkFailures.push(link);
      }
      if (["", "catalogo/", "lista/"].includes(route)) {
        await mobile.evaluate(axe);
        const violations = await mobile.evaluate(async () => (await window.axe.run({ runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] })).violations.map((item) => ({ id: item.id, nodes: item.nodes.map((node) => node.target) })));
        assert.deepEqual(violations, [], `axe violations at ${route || "/"}`);
      }
    }
    assert.deepEqual(mobileErrors, []);
    const missing = await mobile.goto(address("titulo/indisponivel/"));
    assert.equal(missing.status(), 404);
    await mobile.getByRole("heading", { name: "Página não encontrada" }).waitFor();
    assert.deepEqual(linkFailures, []);
  } finally {
    await browser.close();
    server.close();
  }
});
