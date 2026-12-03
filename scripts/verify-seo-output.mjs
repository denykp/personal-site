import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const targetArg = process.argv[2] || join(".output", "public");
const outputDir = join(process.cwd(), targetArg);
const portfoliosDir = join(process.cwd(), "content", "portfolios");
const failures = [];
const passed = [];

function check(label, condition, detail) {
  if (condition) {
    passed.push(label);
    return;
  }
  failures.push(`${label}: ${detail}`);
}

function readOutput(relPath) {
  const fullPath = join(outputDir, relPath);
  if (!existsSync(fullPath)) {
    failures.push(`Missing generated file: ${targetArg}/${relPath}`);
    return null;
  }
  return readFileSync(fullPath, "utf8");
}

// 1. Verify robots.txt blocks /admin and points to sitemap.xml
const robotsTxt = readOutput("robots.txt");
if (robotsTxt !== null) {
  check(
    "robots.txt disallow rule",
    robotsTxt.includes("Disallow: /admin"),
    `Missing 'Disallow: /admin' in ${targetArg}/robots.txt`
  );
  check(
    "robots.txt sitemap directive",
    robotsTxt.includes("Sitemap: https://pamuji.id/sitemap.xml"),
    `Missing 'Sitemap: https://pamuji.id/sitemap.xml' in ${targetArg}/robots.txt`
  );
}

// 2. Verify sitemap.xml contains all public routes + case studies and excludes /admin/
const portfolioSlugs = existsSync(portfoliosDir)
  ? readdirSync(portfoliosDir)
      .filter((name) => name.endsWith(".md"))
      .map((name) => name.replace(/\.md$/, ""))
  : [];

check(
  "portfolio markdown sources",
  portfolioSlugs.length > 0,
  "Expected portfolio markdown files in content/portfolios"
);

const sitemapXml = readOutput("sitemap.xml");
if (sitemapXml !== null) {
  check(
    "sitemap excludes /admin",
    !sitemapXml.includes("/admin"),
    `Found '/admin' URL inside ${targetArg}/sitemap.xml`
  );

  const expectedLocs = [
    "https://pamuji.id/",
    "https://pamuji.id/experience",
    "https://pamuji.id/portfolio",
    ...portfolioSlugs.map((slug) => `https://pamuji.id/portfolio/${slug}`),
  ];

  const missingLocs = expectedLocs.filter((loc) => !sitemapXml.includes(`<loc>${loc}</loc>`));
  check(
    `sitemap includes all ${expectedLocs.length} public URLs`,
    missingLocs.length === 0,
    `Missing sitemap <loc> entries: ${missingLocs.join(", ")}`
  );
}

// 3. Verify /admin/login sets noindex, nofollow when prerendered as a static HTML file
const adminLoginPath = join("admin", "login", "index.html");
if (existsSync(join(outputDir, adminLoginPath))) {
  const adminLoginHtml = readOutput(adminLoginPath);
  if (adminLoginHtml !== null) {
    check(
      "admin login noindex directive",
      adminLoginHtml.includes("noindex, nofollow"),
      "Missing 'noindex, nofollow' meta tag on /admin/login"
    );
  }
}

// 4. Verify home page OG cover, manifest, and Person schema
const homeHtml = readOutput("index.html");
if (homeHtml !== null) {
  check(
    "home page og:image",
    homeHtml.includes("https://pamuji.id/images/og-cover.png"),
    `Missing OG cover image tag in ${targetArg}/index.html`
  );
  check(
    "home page webmanifest link",
    homeHtml.includes("site.webmanifest"),
    `Missing site.webmanifest link in ${targetArg}/index.html`
  );
  check(
    "home page Person JSON-LD",
    homeHtml.includes('"@type":"Person"'),
    `Missing Person schema in ${targetArg}/index.html`
  );
}

// 5. Verify all generated project case-study pages include SoftwareApplication & BreadcrumbList schema
const missingCaseStudies = [];
const missingCaseStudySchema = [];

for (const slug of portfolioSlugs) {
  const relHtml = join("portfolio", slug, "index.html");
  const fullHtml = join(outputDir, relHtml);
  if (!existsSync(fullHtml)) {
    missingCaseStudies.push(slug);
    continue;
  }
  const html = readFileSync(fullHtml, "utf8");
  if (!html.includes('"@type":"SoftwareApplication"') || !html.includes('"@type":"BreadcrumbList"')) {
    missingCaseStudySchema.push(slug);
  }
}

check(
  `all ${portfolioSlugs.length} portfolio case-study HTML files exist`,
  missingCaseStudies.length === 0,
  `Missing case-study HTML pages: ${missingCaseStudies.join(", ")}`
);
check(
  "all portfolio case studies include SoftwareApplication and BreadcrumbList schema",
  missingCaseStudySchema.length === 0,
  `Missing schema nodes in case studies: ${missingCaseStudySchema.join(", ")}`
);

// 6. Verify Cloudflare Pages _routes.json excludes static sitemap.xml when present
if (existsSync(join(outputDir, "_routes.json"))) {
  const routesRaw = readOutput("_routes.json");
  if (routesRaw !== null) {
    let parsedRoutes = null;
    try {
      parsedRoutes = JSON.parse(routesRaw);
    } catch {
      parsedRoutes = null;
    }
    check(
      "Cloudflare _routes.json excludes /sitemap.xml",
      Array.isArray(parsedRoutes?.exclude) && parsedRoutes.exclude.includes("/sitemap.xml"),
      `Missing '/sitemap.xml' in ${targetArg}/_routes.json exclude list`
    );
  }
}

// 7. Verify Cloudflare _redirects and critical static assets exist
const redirectsFile = readOutput("_redirects");
if (redirectsFile !== null) {
  check(
    "Cloudflare _redirects resume rule",
    redirectsFile.includes(
      "/files/Resume%20-%20Deny%20Kristianto%20Pamuji.pdf /files/resume-deny-kristianto-pamuji.pdf 301"
    ),
    `Missing 301 resume redirect rule in ${targetArg}/_redirects`
  );
}

check(
  "resume PDF static asset",
  existsSync(join(outputDir, "files", "resume-deny-kristianto-pamuji.pdf")),
  `Missing ${targetArg}/files/resume-deny-kristianto-pamuji.pdf`
);
check(
  "OG cover PNG static asset",
  existsSync(join(outputDir, "images", "og-cover.png")),
  `Missing ${targetArg}/images/og-cover.png`
);

for (const item of passed) {
  console.log(`PASS: ${item}`);
}

if (failures.length > 0) {
  for (const err of failures) {
    console.error(`FAIL: ${err}`);
  }
  process.exit(1);
}

console.log(`Verified ${passed.length} SEO and deployment checks cleanly (${targetArg}).`);
