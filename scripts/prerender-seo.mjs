import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'https://warhorsebrokerage.com';
const DIST_DIR = path.resolve('dist');
const SEO_DIR = path.join(DIST_DIR, '_seo');

const ROUTES = [
  {
    slug: 'quote',
    canonicalPath: '/quote',
    title: 'Request a Commercial Freight Quote | WARHORSE',
    desc: 'Request direct pricing and capacity for Standard Freight (FTL, LTL, Intermodal, Flatbed, Reefer) or Customized 5PL Logistics across the USA, Mexico, and Canada.',
  },
  {
    slug: 'services',
    canonicalPath: '/services',
    title: 'Logistics & Specialized Freight Services | WARHORSE',
    desc: 'Full Truckload (FTL), LTL, cross-border drayage, warehousing, transloading, and 5PL supply chain management between the United States and Mexico.',
  },
  {
    slug: 'about',
    canonicalPath: '/about',
    title: 'About Warhorse | Corporate Structure & Fleet (Santa Teresa, NM & Cd. Juárez)',
    desc: 'Learn about Warhorse Brokerage LLC, Warhorse Transportation LLC (Santa Teresa, NM), and Warhorse México (Cd. Juárez, CHIH) with 300+ own power units.',
  },
  {
    slug: 'security',
    canonicalPath: '/security',
    title: 'CTPAT Security & Compliance | WARHORSE',
    desc: 'CTPAT certified cross-border security protocols, ISO 17712 seals, 24/7 GPS satellite monitoring via Samsara, and FMCSA compliance.',
  },
  {
    slug: 'carriers',
    canonicalPath: '/carriers',
    title: 'Become a Carrier — Request Carrier Packet | WARHORSE',
    desc: 'Haul with Warhorse Brokerage LLC. Access consistent cross-border and domestic freight with Fuel Advance, Quick Pay, and 30-day standard payment programs.',
  },
  {
    slug: 'carrier',
    canonicalPath: '/carriers',
    title: 'Become a Carrier — Request Carrier Packet | WARHORSE',
    desc: 'Haul with Warhorse Brokerage LLC. Access consistent cross-border and domestic freight with Fuel Advance, Quick Pay, and 30-day standard payment programs.',
  },
  {
    slug: 'apply',
    canonicalPath: '/apply',
    title: 'Apply Today — CDL & Cross-Border Driver Careers | WARHORSE',
    desc: 'Join Warhorse in Santa Teresa, NM or Ciudad Juárez, CHIH. Open positions for CDL Drivers, Cross-Border Drivers, Ramperos, Dispatch, Brokerage, and Mechanics.',
  },
  {
    slug: 'contact',
    canonicalPath: '/contact',
    title: 'Contact Us — U.S. & Mexico Directory | WARHORSE',
    desc: 'Direct contact directory for Warhorse in Santa Teresa, NM and Ciudad Juárez, CHIH: Quotes & Billing, CTPAT Security & Compliance, and Human Resources.',
  },
  {
    slug: 'track',
    canonicalPath: '/track',
    title: 'Track Your Freight — Real-Time Shipment Status | WARHORSE',
    desc: 'Track your freight status in real time with Samsara satellite telemetry and Warhorse Logistics control tower visibility.',
  },
  {
    slug: 'resources',
    canonicalPath: '/resources',
    title: 'Operations & System Resources Portal | WARHORSE',
    desc: 'Authorized access portal for Warhorse Admin Hub, Driver Hub, Warhorse HR Hub, Samsara Telemetry, and TMS platforms.',
  },
  {
    slug: 'privacy',
    canonicalPath: '/privacy',
    title: 'Privacy Policy | WARHORSE',
    desc: 'Privacy Policy and data protection practices for Warhorse Brokerage LLC and affiliated logistics entities.',
  },
  {
    slug: 'book-load',
    canonicalPath: '/book-load',
    title: 'Book a Freight Load | WARHORSE',
    desc: 'Authorized dispatch and booking portal for scheduled freight shipments across the USA and Mexico.',
  },
];

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function injectRouteMeta(baseHtml, route) {
  const canonical = `${BASE_URL}${route.canonicalPath}`;
  const hrefEn = `${canonical}?lang=en`;
  const hrefEs = `${canonical}?lang=es`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.desc);

  const breadcrumbJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${BASE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: route.title.replace(/\s*\|\s*WARHORSE$/i, ''),
        item: canonical,
      },
    ],
  });

  return baseHtml
    .replace(/<title>[^<]*<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="alternate" hreflang="en" href="${hrefEn}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="es"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="alternate" hreflang="es" href="${hrefEs}" />`
    )
    .replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="alternate" hreflang="x-default" href="${canonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<\/head>/i,
      `    <script id="seo-breadcrumb-jsonld" type="application/ld+json">${breadcrumbJsonLd}</script>\n  </head>`
    );
}

const baseHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
fs.mkdirSync(SEO_DIR, { recursive: true });

for (const route of ROUTES) {
  const html = injectRouteMeta(baseHtml, route);
  fs.writeFileSync(path.join(SEO_DIR, `${route.slug}.html`), html, 'utf-8');
}

const notFoundHtml = baseHtml
  .replace(/<title>[^<]*<\/title>/i, '<title>404 — Page Not Found | WARHORSE</title>')
  .replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    '<meta name="robots" content="noindex, nofollow" />'
  );
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

console.log(`[prerender-seo] Generated ${ROUTES.length} route SEO HTML shells + 404.html`);
