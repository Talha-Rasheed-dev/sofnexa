import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSite } from './context.jsx';
import { img, intlPhone } from './lib.js';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content ?? '');
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

function organization(s, origin) {
  const site = s('site_name', 'Sofnexa');
  const phone = intlPhone(s('phone'));
  const logo = s('logo') && !/\.svg$/i.test(s('logo')) ? origin + img(s('logo')) : origin + '/logo.png';
  const ogImg = s('og_image') && !/\.svg$/i.test(s('og_image')) ? origin + img(s('og_image')) : origin + '/og-default.jpg';
  const sameAs = ['facebook', 'linkedin', 'github', 'instagram', 'google_business'].map((k) => s(k)).filter(Boolean);
  const org = {
    '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'], '@id': origin + '/#org', name: site, url: origin + '/',
    logo, image: ogImg, description: s('meta_description'), telephone: phone, email: s('email'),
    address: { '@type': 'PostalAddress', streetAddress: 'Jogi Chowk', addressLocality: 'Sahiwal', addressRegion: 'Punjab', addressCountry: 'PK' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '20:00' }],
    areaServed: ['Sahiwal', 'Pakistan', 'Worldwide'],
    contactPoint: [{ '@type': 'ContactPoint', telephone: phone, contactType: 'customer support', availableLanguage: ['English', 'Urdu'] }],
  };
  if (s('geo_lat') && s('geo_lng')) org.geo = { '@type': 'GeoCoordinates', latitude: Number(s('geo_lat')), longitude: Number(s('geo_lng')) };
  if (sameAs.length) org.sameAs = sameAs;
  return { '@context': 'https://schema.org', '@graph': [org, { '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: site, publisher: { '@id': origin + '/#org' }, inLanguage: 'en' }] };
}

/**
 * Sets title, description, canonical, Open Graph / Twitter tags and JSON-LD for the current page.
 * The server already sends the same data for the first load (SEO for crawlers); this keeps it correct
 * while the visitor navigates inside the app.
 */
export function useSeo({ title, description, image, robots, type, crumb, ld } = {}) {
  const { s, ready } = useSite();
  const { pathname } = useLocation();
  const ldKey = JSON.stringify(ld || []);

  useEffect(() => {
    if (!ready) return undefined;
    const origin = window.location.origin;
    const site = s('site_name', 'Sofnexa');
    const full = !title ? s('meta_title', site) : title.toLowerCase().includes(site.toLowerCase()) ? title : `${title} | ${site}`;
    const desc = description || s('meta_description');
    const canon = origin + (pathname === '/' ? '/' : pathname.replace(/\/$/, ''));
    const ogImage = image
      ? (/^https?:/.test(image) ? image : origin + img(image))
      : (s('og_image') && !/\.svg$/i.test(s('og_image')) ? origin + img(s('og_image')) : origin + '/og-default.jpg');

    document.title = full;
    setMeta('name', 'description', desc);
    setMeta('name', 'robots', robots || 'index,follow,max-image-preview:large,max-snippet:-1');
    setCanonical(canon);
    setMeta('property', 'og:site_name', site);
    setMeta('property', 'og:locale', 'en_PK');
    setMeta('property', 'og:type', type || 'website');
    setMeta('property', 'og:url', canon);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:image', ogImage);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', full);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', ogImage);

    // replace every JSON-LD block (server-sent ones included) with the blocks for this page
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove());
    const blocks = [organization(s, origin)];
    if (crumb) {
      blocks.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: crumb, item: canon },
      ] });
    }
    (ld || []).forEach((b) => blocks.push({ '@context': 'https://schema.org', ...b }));
    blocks.forEach((b) => {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.text = JSON.stringify(b);
      document.head.appendChild(el);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, title, description, image, robots, type, crumb, ldKey, pathname]);
}
