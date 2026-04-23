#!/usr/bin/env bun
// Generates dist/sitemap.xml + dist/robots.txt from the route list below.
// Run post-`vite build`. Keep this list in sync with src/router.tsx — when
// you add/remove/rename a public route, update `routes` here too (see
// LLM_GUIDE.md § 13 "Adding New Pages").
//
// The sitemap doubles as the canonical list for uptime monitoring: any
// external pinger (or the CI smoke test) should fetch /sitemap.xml and hit
// every <loc> — if any returns non-200, the deploy is broken.

import { writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const BASE_URL = process.env.SITE_URL ?? 'https://theharpmediamethod.com'
const OUT_DIR = 'dist'

type Route = { path: string; changefreq: string; priority: number }

const routes: Route[] = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/b', changefreq: 'weekly', priority: 0.9 },
  { path: '/dm', changefreq: 'weekly', priority: 0.9 },
  { path: '/almost-there', changefreq: 'monthly', priority: 0.3 },
  { path: '/confirmation', changefreq: 'monthly', priority: 0.3 },
  { path: '/eg', changefreq: 'weekly', priority: 0.9 },
  { path: '/eg/almost-there', changefreq: 'monthly', priority: 0.3 },
  { path: '/eg/confirmation', changefreq: 'monthly', priority: 0.3 },
  { path: '/training', changefreq: 'weekly', priority: 0.8 },
  { path: '/watch', changefreq: 'weekly', priority: 0.8 },
  { path: '/apply', changefreq: 'weekly', priority: 0.7 },
  { path: '/call-confirmed', changefreq: 'monthly', priority: 0.3 },
  { path: '/contact', changefreq: 'monthly', priority: 0.5 },
  { path: '/privacy-policy', changefreq: 'yearly', priority: 0.2 },
  { path: '/refund-policy', changefreq: 'yearly', priority: 0.2 },
  { path: '/terms', changefreq: 'yearly', priority: 0.2 },
]

const today = new Date().toISOString().split('T')[0]

const urlEntries = routes
  .map(
    (r) => `  <url>
    <loc>${BASE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`
  )
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap-0.9">
${urlEntries}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true })
writeFileSync(join(OUT_DIR, 'sitemap.xml'), sitemap)
writeFileSync(join(OUT_DIR, 'robots.txt'), robots)

console.log(`[sitemap] wrote ${routes.length} routes to ${OUT_DIR}/sitemap.xml`)
console.log(`[sitemap] wrote ${OUT_DIR}/robots.txt (Sitemap: ${BASE_URL}/sitemap.xml)`)
