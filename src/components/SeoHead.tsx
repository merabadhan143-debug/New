import {useEffect} from 'react';
import {SITE_CONFIG} from '../config/siteConfig';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
  noIndex?: boolean;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({title, description, path, structuredData, noIndex}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:site_name', SITE_CONFIG.brandName);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    const origin = SITE_CONFIG.siteUrl || window.location.origin;
    const canonicalUrl = `${origin.replace(/\/+$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
    setMetaTag('property', 'og:url', canonicalUrl);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    if (SITE_CONFIG.gscVerification) {
      setMetaTag('name', 'google-site-verification', SITE_CONFIG.gscVerification);
    }

    // Dynamic route-level JSON-LD structured data
    const existingScript = document.head.querySelector('script[data-mb-jsonld="route"]');
    if (existingScript) existingScript.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-mb-jsonld', 'route');
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.head.querySelector('script[data-mb-jsonld="route"]');
      if (s) s.remove();
    };
  }, [title, description, path, structuredData, noIndex]);

  return null;
}
