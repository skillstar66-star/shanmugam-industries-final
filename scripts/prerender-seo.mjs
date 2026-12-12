import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const SITE_ORIGIN = 'https://www.shanmugamindustries.in';
const DIST_DIR = path.resolve('dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadProducts() {
  const result = await esbuild.build({
    entryPoints: [path.resolve('src/data/productsData.ts')],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  const mod = await import(dataUrl);
  return mod.ALL_PRODUCTS;
}

function buildRouteHtml(baseHtml, routeConfig) {
  const {
    routePath,
    title,
    description,
    keywords,
    ogImage = '/images/hero-smg-products.jpg',
    ogType = 'website',
    jsonLd,
    noscriptHtml,
  } = routeConfig;

  const normalizedPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
  const absoluteImage = ogImage.startsWith('http') ? ogImage : `${SITE_ORIGIN}${ogImage}`;

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
      `<meta name="description" content="${escapeHtml(description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/s,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/s,
      `<meta property="og:type" content="${escapeHtml(ogType)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/s,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/s,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/s,
      `<meta property="og:image" content="${escapeHtml(absoluteImage)}" />`
    )
    .replace(
      /<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/>/s,
      `<meta property="twitter:title" content="${escapeHtml(title)}" />`
    )
    .replace(
      /<meta\s+property="twitter:description"\s+content="[^"]*"\s*\/>/s,
      `<meta property="twitter:description" content="${escapeHtml(description)}" />`
    )
    .replace(
      /<meta\s+property="twitter:image"\s+content="[^"]*"\s*\/>/s,
      `<meta property="twitter:image" content="${escapeHtml(absoluteImage)}" />`
    );

  if (keywords) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/s,
      `<meta name="keywords" content="${escapeHtml(keywords)}" />`
    );
  }

  if (jsonLd) {
    const payload = Array.isArray(jsonLd)
      ? { '@context': 'https://schema.org', '@graph': jsonLd }
      : jsonLd;
    const jsonLdTag = `    <script type="application/ld+json" data-seo-jsonld="route">\n      ${JSON.stringify(payload)}\n    </script>\n  </head>`;
    html = html.replace('  </head>', jsonLdTag);
  }

  if (noscriptHtml) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript>${noscriptHtml}</noscript>`
    );
  }

  return html;
}

async function main() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error(`Expected built HTML at ${BASE_HTML_PATH}`);
  }

  const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
  const products = await loadProducts();

  const routes = [
    {
      routePath: '/products',
      title: 'SMG Product Catalog: Body Fillers, Metal Pastes & Polyester Putty | Shanmugam Industries™',
      description:
        'Explore all 7 SMG automotive refinish products by Shanmugam Industries™: Car Patch, White Metal Paste, Maxfill Paste, Dent Max Filler, Auto Smooth, Light Weight Body Filler & Polyester Putty.',
      keywords:
        'SMG products catalog, 2K polyester body filler India, metal paste wholesale, automotive putty 200g 1kg 2kg 3kg, Shanmugam Industries Coimbatore',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${SITE_ORIGIN}/products`,
        name: 'SMG Automotive Refinish Formulations Catalog',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: products.length,
          itemListElement: products.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_ORIGIN}/products/${p.id}`,
            name: p.name,
          })),
        },
      },
      noscriptHtml: `<h1>SMG Automotive Body Fillers &amp; Metal Pastes</h1><ul>${products
        .map((p) => `<li><a href="/products/${p.id}">${escapeHtml(p.name)}</a> - ${escapeHtml(p.shortDesc)}</li>`)
        .join('')}</ul>`,
    },
    {
      routePath: '/about',
      title: 'About Shanmugam Industries™ | Body Filler Manufacturer in Karamadai, Coimbatore',
      description:
        'Learn about Shanmugam Industries™ (SMG) in Karamadai, Coimbatore—manufacturing 2K polyester body fillers, metal pastes, and automotive finishing putties with batch-tested precision.',
      keywords:
        'About Shanmugam Industries, automotive putty manufacturer Coimbatore, body filler factory Karamadai, SMG refinish manufacturer India',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        url: `${SITE_ORIGIN}/about`,
        name: 'About Shanmugam Industries™',
        mainEntity: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      noscriptHtml:
        '<h1>About Shanmugam Industries™</h1><p>Manufacturer of SMG automotive body fillers, metal pastes, and polyester putties in Karamadai, Coimbatore, Tamil Nadu 641104.</p>',
    },
    {
      routePath: '/contact',
      title: 'Contact Shanmugam Industries™ | Wholesale & Dealership Inquiries (Coimbatore)',
      description:
        'Contact Shanmugam Industries™ in Karamadai, Coimbatore (+91 8925845873) for wholesale automotive body filler, metal paste pricing, trial samples, and OEM private label orders.',
      keywords:
        'contact Shanmugam Industries, body filler wholesale Coimbatore, SMG dealership inquiry, Karamadai automotive putty supplier',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        url: `${SITE_ORIGIN}/contact`,
        name: 'Contact Shanmugam Industries™',
        mainEntity: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      noscriptHtml:
        '<h1>Contact Shanmugam Industries™</h1><p>5/3 Manivilas St, President Colony, Karamadai, Coimbatore 641104 | Phone: +91 8925845873 | Email: office@shanmugamindustries.in</p>',
    },
    ...products.map((product) => {
      const jsonLd = [
        {
          '@type': 'Product',
          name: product.name,
          sku: product.id,
          image: `${SITE_ORIGIN}${product.image}`,
          description: product.fullDesc,
          category: product.category,
          brand: { '@type': 'Brand', name: 'SMG - Shanmugam Industries™' },
          manufacturer: { '@id': `${SITE_ORIGIN}/#organization` },
          additionalProperty: product.specs.map((spec) => ({
            '@type': 'PropertyValue',
            name: spec.label,
            value: spec.val,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_ORIGIN}/products` },
            {
              '@type': 'ListItem',
              position: 3,
              name: product.name,
              item: `${SITE_ORIGIN}/products/${product.id}`,
            },
          ],
        },
      ];

      if (product.faqs && product.faqs.length > 0) {
        jsonLd.push({
          '@type': 'FAQPage',
          mainEntity: product.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        });
      }

      return {
        routePath: `/products/${product.id}`,
        title: product.seoTitle || `${product.name} | Shanmugam Industries™`,
        description: product.seoDescription || product.shortDesc,
        keywords: product.keywords?.join(', '),
        ogImage: product.image,
        ogType: 'product',
        jsonLd,
        noscriptHtml: `<h1>${escapeHtml(product.name)}</h1><p>${escapeHtml(product.fullDesc)}</p><p>Available sizes: ${escapeHtml(
          product.packSizes.join(', ')
        )}</p>`,
      };
    }),
  ];

  for (const route of routes) {
    const outDir = path.join(DIST_DIR, route.routePath.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, 'index.html');
    fs.writeFileSync(outFile, buildRouteHtml(baseHtml, route), 'utf8');
  }

  console.log(`Generated static SEO HTML for ${routes.length} routes in dist/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
