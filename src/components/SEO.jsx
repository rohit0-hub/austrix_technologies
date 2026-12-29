import { useEffect } from 'react';

const SITE_URL = 'https://www.austrixinnovations.com';
const SITE_NAME = 'Austrix Innovations';
const DEFAULT_IMAGE = `${SITE_URL}/ausatlogo.jpeg`;

const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const SEO = ({
  title,
  description,
  keywords,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  breadcrumbs,
  schema,
}) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} — IT Solutions, Custom CRM, Web & Mobile App Development`;
    const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    if (keywords) upsertMeta('name', 'keywords', keywords);
    upsertMeta('name', 'robots', robots);

    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:locale', 'en_IN');

    // Twitter Cards
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);

    // Dynamic page-level JSON-LD (BreadcrumbList + optional extra schema)
    const graphItems = [];
    if (breadcrumbs && breadcrumbs.length > 0) {
      graphItems.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${crumb.path}`,
        })),
      });
    }
    if (schema) {
      if (Array.isArray(schema)) {
        graphItems.push(...schema);
      } else {
        graphItems.push(schema);
      }
    }

    const existingScript = document.head.querySelector('script[data-seo-schema="page"]');
    if (graphItems.length > 0) {
      const script = existingScript || document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-schema', 'page');
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graphItems,
      });
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, keywords, path, image, type, robots, breadcrumbs, schema]);

  return null;
};

export default SEO;
