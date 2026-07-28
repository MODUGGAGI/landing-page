import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the audience landing contract", async () => {
  const response = await render();
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<html[^>]*lang="ko"/i);
  assert.match(html, /<title>모두의 한숨 \| 익명 한숨 지도<\/title>/i);
  assert.match(html, /data-audience-gate="true"/);
  assert.match(html, /data-mode-switcher="true"/);
  assert.match(html, /data-hero-copy="true"/);
  assert.match(html, /data-region-overview="true"/);
  assert.match(html, /data-overview-map-art="true"/);
  assert.match(html, /data-sigh-intensity-demo="true"/);
  assert.equal((html.match(/data-intensity-option="true"/g) ?? []).length, 1);
  assert.match(html, /aria-pressed="true"/);
  assert.match(html, /한숨도 저마다 다르니까/);
  assert.match(html, /한숨을 녹음하면/);
  assert.match(html, /한숨을 녹음하는 중/);
  assert.match(html, /data-detail-map-art="true"/);
  assert.match(html, /data-map-source="(?:\/landing-page\/|\/)?maps\/seoul-overview\.png"/);
  assert.match(html, /data-map-source="(?:\/landing-page\/|\/)?maps\/hongdae-detail\.png"/);
  assert.match(html, /data-rankings-phone="true"/);
  assert.doesNotMatch(html, /data-rankings-board="true"/);
  assert.doesNotMatch(html, /phone-record-scene/);
  assert.doesNotMatch(html, /district-bubble/);
  assert.doesNotMatch(html, /collective-pins|collective-pin/);
  assert.match(html, /data-prototype-cta="true"/);
  assert.match(html, /href="(?:\/landing-page\/|\/)?prototype\/sigh-map-prototype\.html"/);
  const sighGlyphs = html.match(/data-sigh-glyph="true"/g) ?? [];
  assert.ok(sighGlyphs.length >= 9);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("presents rankings as an in-app phone tab", async () => {
  // Given: the user-facing landing page is server-rendered.
  const response = await render();

  // When: the ranking showcase structure is inspected.
  const html = await response.text();
  const categoryTabs = html.match(/data-ranking-category-tab="true"/g) ?? [];
  const appNavigationItems = html.match(/data-ranking-app-nav-item="true"/g) ?? [];

  // Then: ranking categories and the selected app destination live inside a phone scene.
  assert.equal(categoryTabs.length, 2);
  assert.equal(appNavigationItems.length, 3);
  assert.match(html, /data-ranking-app-nav-active="true"/);
  assert.match(html, /role="tabpanel"/);
  assert.match(
    html,
    /aria-label="새롭게 디자인한 모바일 앱 화면 예시"[\s\S]*data-rankings-phone="true"[\s\S]*data-sigh-intensity-demo="true"/,
  );
  assert.doesNotMatch(html, /class="rankings-showcase"/);
});

test("keeps the prototype deployable and motion accessible", async () => {
  const [landing, styles, packageJson] = await Promise.all([
    readFile(new URL("../app/landing/LandingExperience.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    access(new URL("public/prototype/sigh-map-prototype.html", projectRoot)),
  ]);

  assert.match(landing, /gsap\/ScrollTrigger/);
  assert.match(landing, /aria-pressed/);
  assert.match(landing, /aria-disabled/);
  assert.match(landing, /data-team-cta="true"/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
  assert.match(styles, /--orange:\s*#ff6d2e/i);
  assert.match(styles, /\.cinematic-story\s*\{[\s\S]*min-height:\s*255vh/);
  assert.match(packageJson, /"gsap"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

test("bundles both map screenshots used by the phone scenes", async () => {
  await Promise.all([
    access(new URL("../public/maps/seoul-overview.png", import.meta.url)),
    access(new URL("../public/maps/hongdae-detail.png", import.meta.url)),
  ]);
});

test("renders bundled map screenshots without the Vinext image proxy", async () => {
  const response = await render();
  const html = await response.text();

  assert.match(html, /src="(?:\/landing-page\/|\/)?maps\/seoul-overview\.png"/);
  assert.match(html, /src="(?:\/landing-page\/|\/)?maps\/hongdae-detail\.png"/);
  assert.doesNotMatch(html, /\/_vinext\/image\?url=%2Fmaps/i);
});

test("renders dense sigh maps with collapsed interactive pins", async () => {
  // Given: the user-facing landing page is server-rendered.
  const response = await render();

  // When: the generated phone scenes are inspected.
  const html = await response.text();
  const sighPins = html.match(/data-sigh-pin="true"/g) ?? [];
  const interactivePins = html.match(/data-interactive-sigh-pin="true"/g) ?? [];
  const collapsedPins = html.match(/aria-expanded="false"/g) ?? [];

  // Then: both detail maps look populated while every detail popover starts closed.
  assert.ok(sighPins.length >= 24);
  assert.ok(interactivePins.length >= 6);
  assert.ok(collapsedPins.length >= 6);
  assert.doesNotMatch(html, /data-sigh-detail-card="true"/);
  assert.doesNotMatch(html, /data-sigh-play="true"/);
  assert.doesNotMatch(html, /data-sigh-like="true"/);
});
