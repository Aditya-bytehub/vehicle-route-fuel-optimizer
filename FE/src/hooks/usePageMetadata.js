import { useEffect } from 'react';
import pages from '../pages.json';

export default function usePageMetadata(pageName) {
  useEffect(() => {
    const page = pages[pageName];
    [...document.body.attributes]
      .filter((attribute) => attribute.name.startsWith('data-') || attribute.name === 'class')
      .forEach((attribute) => document.body.removeAttribute(attribute.name));

    const attrs = page?.bodyAttrs || '';
    for (const match of attrs.matchAll(/([\\w-]+)(?:="([^"]*)")?/g)) {
      if (!['class', 'data-page', 'data-title', 'data-subtitle'].includes(match[1])) continue;
      document.body.setAttribute(match[1], match[2] || '');
    }

    document.title = pageName === 'index.html'
      ? 'RouteForge — Intelligent Route Operations'
      : `${pageName.replace('.html', '').replaceAll('-', ' ')} · RouteForge`;
  }, [pageName]);
}
