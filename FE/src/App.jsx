import React, { useEffect, useMemo, useState } from 'react';
import pageRegistry from './pageRegistry';
import useLegacyScripts from './hooks/useLegacyScripts';
import usePageMetadata from './hooks/usePageMetadata';

function resolvePageName(pathname) {
  const fileName = pathname.split('/').filter(Boolean).pop() || 'index.html';
  return fileName.includes('.') ? fileName : 'index.html';
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  const pageName = useMemo(() => resolvePageName(path), [path]);
  const Page = pageRegistry[pageName] || pageRegistry['index.html'];

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useLegacyScripts(pageName);
  usePageMetadata(pageName);

  return <Page key={pageName} />;
}
