import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Html from '../components/Html/Html.js';
import app from '../app.js';

export { app };

// Renders one complete HTML document for a page component.
export function renderDocument(component, debug) {
  const body = renderToStaticMarkup(component);
  return '<!doctype html>\n' + renderToStaticMarkup(
    React.createElement(Html, { debug, body }),
  );
}
