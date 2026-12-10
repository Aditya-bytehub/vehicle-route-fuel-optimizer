import React from 'react';

/** Shared mount point for page markup and the existing DOM-based interactions. */
export default function PageContent({ html, pageName }) {
  return (
    <div
      className="react-page"
      data-page-name={pageName}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
