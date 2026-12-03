#!/usr/bin/env node
/**
 * SEO signal checker for tidyflowapp.com (or local BASE_URL).
 *
 * Prints status, final URL, meta robots, X-Robots-Tag, and canonical for:
 * - every sitemap URL
 * - sample ?lang= variants
 * - www counterparts
 * - an unknown 404 URL
 *
 * Usage:
 *   node scripts/check-seo-signals.mjs
 *   BASE_URL=http://127.0.0.1:3050 node scripts/check-seo-signals.mjs
 *   OUT=before.json node scripts/check-seo-signals.mjs
 */

import { writeFileSync } from "node:fs";

const BASE = (process.env.BASE_URL || "https://tidyflowapp.com").replace(/\/$/, "");
/** Canonicals always use the public apex, even when probing a local BASE_URL. */
const CANONICAL_ORIGIN = (process.env.CANONICAL_ORIGIN || "https://tidyflowapp.com").replace(/\/$/, "");
const OUT = process.env.OUT || "";
const UA = "TidyFlowSeoCheck/1.0";

const LANG_SAMPLES = [
  "/?lang=es",
  "/pricing?lang=pt",
  "/features?lang=ar",
  "/careers?lang=fr",
  "/blog?lang=de",
  "/blog/cleaning-software-buying-guide?lang=de",
  "/whats-new/offline-gps?lang=fr",
  "/cleaning-company-software?lang=pt",
  "/best-commercial-cleaning-software?lang=es",
  "/contact?lang=cn",
];

const WWW_SAMPLES = ["/pricing", "/blog/cleaning-software-buying-guide", "/"];
const UNKNOWN = "/seo-check-missing-page-xyz";

function apexToWww(url) {
  return url.replace("://tidyflowapp.com", "://www.tidyflowapp.com");
}

async function loadSitemapUrls() {
  const res = await fetch(`${BASE}/sitemap.xml`, { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(`sitemap ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((m) => m[1].trim());
}

function extractSignals(html) {
  const robots = [];
  for (const m of html.matchAll(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["'][^>]*>/gi)) {
    robots.push(m[1]);
  }
  for (const m of html.matchAll(/content=["']([^"']+)["'][^>]+name=["']robots["']/gi)) {
    robots.push(m[1]);
  }
  // Next.js streamed metadata payloads
  for (const m of html.matchAll(/\\"name\\":\\"robots\\",\\"content\\":\\"([^\\"]+)\\"/g)) {
    robots.push(m[1]);
  }
  for (const m of html.matchAll(/\["robots","\d+","\$undefined",\{[^]*?"children":"([^"]+)"/g)) {
    robots.push(m[1]);
  }
  for (const m of html.matchAll(/name=\\"robots\\"[^\\]*content=\\"([^\\"]+)\\"/g)) {
    robots.push(m[1]);
  }
  for (const m of html.matchAll(/"name":"robots","content":"([^"]+)"/g)) {
    robots.push(m[1]);
  }

  const canonicals = [];
  for (const m of html.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/gi)) {
    canonicals.push(m[1]);
  }
  for (const m of html.matchAll(/href=["']([^"']+)["'][^>]+rel=["']canonical["']/gi)) {
    canonicals.push(m[1]);
  }
  for (const m of html.matchAll(/rel=\\"canonical\\"[^\\]*href=\\"([^\\"]+)\\"/g)) {
    canonicals.push(m[1]);
  }
  for (const m of html.matchAll(/"rel":"canonical","href":"([^"]+)"/g)) {
    canonicals.push(m[1]);
  }
  for (const m of html.matchAll(/\["canonical","\d+","\$undefined",\{[^]*?"children":"([^"]+)"/g)) {
    // uncommon
    canonicals.push(m[1]);
  }
  // Next 15 metadata array form: ["link","...",{"rel":"canonical","href":"..."}]
  for (const m of html.matchAll(/rel\\?":\\?"canonical\\?",\\?"href\\?":\\?"([^\\"]+)\\?"/g)) {
    canonicals.push(m[1]);
  }
  for (const m of html.matchAll(/"canonical","[^"]*","children":"([^"]+)"/g)) {
    canonicals.push(m[1]);
  }

  const uniq = (arr) => [...new Set(arr.filter(Boolean))];
  return { robots: uniq(robots), canonicals: uniq(canonicals) };
}

async function inspect(url) {
  const chain = [];
  let current = url;
  let html = "";
  let xRobots = "";
  let finalStatus = 0;

  for (let hop = 0; hop < 6; hop++) {
    const res = await fetch(current, {
      method: "GET",
      redirect: "manual",
      headers: { "user-agent": UA, accept: "text/html,*/*" },
    });
    const location = res.headers.get("location") || "";
    xRobots = res.headers.get("x-robots-tag") || xRobots;
    chain.push({ url: current, status: res.status, location });
    finalStatus = res.status;

    if (res.status >= 300 && res.status < 400 && location) {
      current = location.startsWith("http") ? location : new URL(location, current).href;
      continue;
    }

    html = await res.text();
    break;
  }

  const signals = extractSignals(html);
  const finalUrl = chain[chain.length - 1]?.url || url;
  return {
    url,
    status: finalStatus,
    finalUrl,
    redirectHops: chain.length - 1,
    chain: chain.map((h) => `${h.status}${h.location ? "→" + h.location : ""}`).join(" | "),
    robots: signals.robots.join(" || ") || "(none)",
    xRobots: xRobots || "(none)",
    canonical: signals.canonicals.join(" || ") || "(none)",
    robotsList: signals.robots,
    canonicalsList: signals.canonicals,
  };
}

function printRow(label, row) {
  console.log(`[${label}] ${row.url}`);
  console.log(
    `  status=${row.status} hops=${row.redirectHops} final=${row.finalUrl}`
  );
  console.log(`  robots=${row.robots}`);
  console.log(`  x-robots=${row.xRobots}`);
  console.log(`  canonical=${row.canonical}`);
}

function toCanonicalUrl(requestUrl) {
  const u = new URL(requestUrl);
  const path = u.pathname.replace(/\/$/, "") || "";
  return `${CANONICAL_ORIGIN}${path}` || CANONICAL_ORIGIN;
}

function expectSitemap(row) {
  const issues = [];
  if (row.status !== 200) issues.push(`status ${row.status}`);
  if (row.redirectHops > 0) issues.push(`redirect hops ${row.redirectHops}`);
  const hasNoindex = row.robotsList.some((r) => /noindex/i.test(r));
  const hasIndex = row.robotsList.some((r) => /\bindex\b/i.test(r) && !/noindex/i.test(r));
  if (hasNoindex) issues.push("has noindex");
  if (!hasIndex && row.robotsList.length) issues.push("missing index");
  const expectedCanon = toCanonicalUrl(row.url);
  const okCanon = row.canonicalsList.some(
    (c) => c.replace(/\/$/, "") === expectedCanon.replace(/\/$/, "")
  );
  if (!okCanon) issues.push(`canonical want ${expectedCanon} got ${row.canonical}`);
  return issues;
}

function expectLangVariant(row) {
  const issues = [];
  if (row.status !== 200) issues.push(`status ${row.status}`);
  const hasNoindex = row.robotsList.some((r) => /noindex/i.test(r));
  const hasIndexFollow = row.robotsList.some(
    (r) => /(?:^|,\s*)index\b/i.test(r) && !/noindex/i.test(r)
  );
  if (!hasNoindex) issues.push("missing noindex");
  if (hasIndexFollow) issues.push("has index (conflict)");
  // Must NOT canonicalize to a different (clean English) URL
  const pageUrl = new URL(row.url);
  const clean = `${pageUrl.origin}${pageUrl.pathname}`.replace(/\/$/, "") || pageUrl.origin;
  for (const c of row.canonicalsList) {
    const cClean = c.replace(/\/$/, "");
    if (cClean === clean || c === row.url) {
      // self-ref OK with noindex, but we prefer none; still not a mixed cross-URL signal
      continue;
    }
    // cross-URL canonical while noindex = mixed signal
    if (hasNoindex) issues.push(`cross-URL canonical ${c}`);
  }
  return issues;
}

function expect404(row) {
  const issues = [];
  if (row.status !== 404) issues.push(`status ${row.status}`);
  const hasNoindex = row.robotsList.some((r) => /noindex/i.test(r));
  const hasIndex = row.robotsList.some((r) => /(?:^|,\s*)index\b/i.test(r) && !/noindex/i.test(r));
  if (!hasNoindex) issues.push("missing noindex");
  if (hasIndex) issues.push("has index,follow leak");
  if (row.canonicalsList.length) issues.push(`has canonical ${row.canonical}`);
  return issues;
}

async function main() {
  console.log(`Base: ${BASE}\n`);
  const results = { base: BASE, at: new Date().toISOString(), rows: [] };
  let failures = 0;

  const sitemapUrls = await loadSitemapUrls();
  console.log(`=== Sitemap (${sitemapUrls.length}) ===`);
  for (const url of sitemapUrls) {
    // When BASE is local, rewrite sitemap absolute prod URLs to local
    const localUrl = url.replace("https://tidyflowapp.com", BASE).replace("http://tidyflowapp.com", BASE);
    const row = await inspect(localUrl);
    const issues = expectSitemap(row);
    printRow(issues.length ? "FAIL sitemap" : "OK sitemap", row);
    if (issues.length) {
      failures += 1;
      console.log(`  issues: ${issues.join("; ")}`);
    }
    results.rows.push({ kind: "sitemap", ...row, issues });
  }

  console.log(`\n=== ?lang= samples ===`);
  for (const path of LANG_SAMPLES) {
    const row = await inspect(`${BASE}${path}`);
    const issues = expectLangVariant(row);
    printRow(issues.length ? "FAIL lang" : "OK lang", row);
    if (issues.length) {
      failures += 1;
      console.log(`  issues: ${issues.join("; ")}`);
    }
    results.rows.push({ kind: "lang", ...row, issues });
  }

  console.log(`\n=== www samples (informational if BASE is not production apex) ===`);
  for (const path of WWW_SAMPLES) {
    let url;
    if (BASE.includes("tidyflowapp.com") && !BASE.includes("www.")) {
      url = apexToWww(`https://tidyflowapp.com${path === "/" ? "/" : path}`);
    } else {
      console.log(`(skip www rewrite for BASE=${BASE})`);
      break;
    }
    const row = await inspect(url);
    printRow("INFO www", row);
    results.rows.push({ kind: "www", ...row, issues: [] });
  }

  console.log(`\n=== Unknown 404 ===`);
  {
    const row = await inspect(`${BASE}${UNKNOWN}`);
    const issues = expect404(row);
    printRow(issues.length ? "FAIL 404" : "OK 404", row);
    if (issues.length) {
      failures += 1;
      console.log(`  issues: ${issues.join("; ")}`);
    }
    results.rows.push({ kind: "404", ...row, issues });
  }

  if (OUT) {
    writeFileSync(OUT, JSON.stringify(results, null, 2));
    console.log(`\nWrote ${OUT}`);
  }

  console.log(`\ncheck-seo-signals: ${failures} failure(s)`);
  process.exit(failures > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
