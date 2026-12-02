import { useEffect } from 'react';
import { SITE } from '../data/siteData';

interface PageSeoProps {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown>;
}

export function PageSeo({ title, description, path, schema }: PageSeoProps) {
  useEffect(() => {
    const canonicalUrl = `${SITE.domain}${path === '/' ? '/' : path}`;
    document.title = title;

    const setMeta = (selector: string, attrName: 'name' | 'property', attrVal: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const existingRouteSchema = document.getElementById('fdm-route-schema');
    if (existingRouteSchema) existingRouteSchema.remove();
    if (schema) {
      const script = document.createElement('script');
      script.id = 'fdm-route-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, path, schema]);

  return null;
}
