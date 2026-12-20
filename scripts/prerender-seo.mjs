import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntry = path.join(ssrDir, 'entry-server.js');
const templatePath = path.join(distDir, 'index.html');

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteSeoToHtml(template, route) {
  const { html, seo, schema, siteUrl } = route;
  const canonicalUrl = `${siteUrl}${seo.path === '/' ? '/' : seo.path}`;
  const safeTitle = escapeHtmlText(seo.title);
  const safeTitleAttr = escapeHtmlAttr(seo.title);
  const safeDescAttr = escapeHtmlAttr(seo.description);
  const safeKeywordsAttr = escapeHtmlAttr(seo.keywords);
  const safeCanonicalAttr = escapeHtmlAttr(canonicalUrl);
  const safeOgImageAttr = escapeHtmlAttr(seo.ogImage);
  const jsonLd = JSON.stringify(schema);

  let out = template;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  out = out.replace(
    /<meta\s+name="keywords"[\s\S]*?\/>/,
    `<meta name="keywords" content="${safeKeywordsAttr}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${safeCanonicalAttr}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${safeCanonicalAttr}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${safeOgImageAttr}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );
  out = out.replace(
    /<script type="application\/ld\+json" id="ips-route-schema">[\s\S]*?<\/script>/,
    () => `<script type="application/ld+json" id="ips-route-schema">${jsonLd}</script>`
  );
  out = out.replace(
    '<div id="root"></div>',
    () => `<div id="root">${html}</div>`
  );
  return out;
}

async function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built index.html at ${templatePath}`);
  }
  if (!fs.existsSync(ssrEntry)) {
    throw new Error(`Missing SSR bundle at ${ssrEntry}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const { PRERENDER_ROUTES, renderRoute } = await import(pathToFileURL(ssrEntry).href);

  const generated = [];
  for (const routePath of PRERENDER_ROUTES) {
    const rendered = renderRoute(routePath);
    const finalHtml = applyRouteSeoToHtml(template, rendered);
    const outFile =
      routePath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${routePath.replace(/^\//, '')}.html`);
    fs.writeFileSync(outFile, finalHtml, 'utf-8');
    generated.push(path.relative(rootDir, outFile));
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Pre-rendered ${generated.length} SEO routes:\n- ${generated.join('\n- ')}`);
}

main().catch((err) => {
  console.error('Pre-render SEO failed:', err);
  process.exit(1);
});
