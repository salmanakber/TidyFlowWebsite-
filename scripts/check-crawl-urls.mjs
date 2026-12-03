#!/usr/bin/env node
/**
 * Crawl-budget sanity check for tidyflowapp.com.
 *
 * - Every sitemap URL must return 200 with no redirect chain.
 * - Known junk / GSC 404 URLs must stay 404 (not soft-200, not redirected home).
 *
 * Usage:
 *   node scripts/check-crawl-urls.mjs
 *   BASE_URL=https://tidyflowapp.com node scripts/check-crawl-urls.mjs
 */

const BASE = (process.env.BASE_URL || "https://tidyflowapp.com").replace(/\/$/, "");

/** GSC "Not found" URLs that should remain hard 404s (never existed / junk). */
const EXPECTED_404_PATHS = [
  "/offline-cleaning-software-25",
  "/cleaning-business-software-267",
  "/janitorial-software-238",
  "/cleaning-company-software-154",
  "/cleaning-payroll-software-29",
  "/cleaning-company-software-118",
  "/cleaning-scheduling-software-0",
  "/cleaning-scheduling-software-11",
  "/offline-cleaning-software-188",
  "/cleaning-time-tracking-software-23",
  "/cleaning-inspection-software-57",
  "/blog/cleaning-dispatch-software-47",
  "/janitorial-software-123",
  "/cleaning-management-software-85",
  "/pricing-54",
  "/cleaning-management-software-33",
  "/contact-20",
  "/blog/cleaning-software-buying-guide-39",
  "/cleaning-time-tracking-software-21",
  "/cleaning-inspection-software-245",
  "/commercial-cleaning-software-57",
  "/blog/why-offline-cleaning-apps-win-5",
  "/cleaning-company-software-236",
  "/$",
  "/&",
];

async function fetchHead(url) {
  const res = await fetch(url, {
    method: "GET",
    redirect: "manual",
    headers: { "user-agent": "TidyFlowCrawlCheck/1.0" },
  });
  const location = res.headers.get("location") || "";
  return { status: res.status, location };
}

async function followRedirects(startUrl, maxHops = 5) {
  const chain = [];
  let url = startUrl;
  for (let i = 0; i < maxHops; i++) {
    const { status, location } = await fetchHead(url);
    chain.push({ url, status, location });
    if (status < 300 || status >= 400 || !location) {
      return chain;
    }
    url = location.startsWith("http") ? location : new URL(location, url).href;
  }
  chain.push({ url, status: "MAX_REDIRECTS", location: "" });
  return chain;
}

function formatChain(chain) {
  return chain
    .map((hop) => {
      const loc = hop.location ? ` → ${hop.location}` : "";
      return `${hop.status}${loc}`;
    })
    .join(" | ");
}

async function loadSitemapUrls() {
  const sitemapUrl = `${BASE}/sitemap.xml`;
  const res = await fetch(sitemapUrl, {
    headers: { "user-agent": "TidyFlowCrawlCheck/1.0" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap: ${res.status} ${sitemapUrl}`);
  }
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((m) => m[1].trim());
  if (urls.length === 0) {
    throw new Error("Sitemap contained no <loc> entries");
  }
  return urls;
}

async function main() {
  let failures = 0;

  console.log(`Base: ${BASE}\n`);
  console.log("=== Sitemap URLs (must be single-hop 200) ===");
  const sitemapUrls = await loadSitemapUrls();
  console.log(`Found ${sitemapUrls.length} URLs\n`);

  for (const url of sitemapUrls) {
    const chain = await followRedirects(url);
    const first = chain[0];
    const ok = chain.length === 1 && first.status === 200;
    if (!ok) {
      failures += 1;
      console.log(`FAIL  ${url}`);
      console.log(`      ${formatChain(chain)}`);
    } else {
      console.log(`OK    200  ${url}`);
    }
  }

  console.log("\n=== Known junk / GSC 404s (must stay 404) ===\n");
  for (const path of EXPECTED_404_PATHS) {
    const url = `${BASE}${path}`;
    const chain = await followRedirects(url);
    const first = chain[0];
    const ok = chain.length === 1 && first.status === 404;
    if (!ok) {
      failures += 1;
      console.log(`FAIL  expected 404  ${url}`);
      console.log(`      ${formatChain(chain)}`);
    } else {
      console.log(`OK    404  ${url}`);
    }
  }

  console.log("");
  if (failures > 0) {
    console.error(`check-crawl-urls: ${failures} failure(s)`);
    process.exit(1);
  }
  console.log("check-crawl-urls: all checks passed");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
