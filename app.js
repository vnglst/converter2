//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import React from 'react';
import { createRoot } from 'react-dom/client';
import Location from './core/Location.js';
import Layout from './components/Layout/Layout.js';

import Index from './pages/index.js';
import About from './pages/about.js';
import Disclaimer from './pages/disclaimer.js';
import NotFound from './pages/404.js';
import InternalError from './pages/500.js';

const routes = {
  '/': () => Index,
  '/about': () => About,
  '/disclaimer': () => Disclaimer,
  '/404': () => NotFound,
  '/500': () => InternalError,
};

const route = async (path, callback) => {
	const handler = routes[path] || routes['/404'];
	const component = await handler();
	await callback(React.createElement(Layout, null, React.createElement(component)));
}

const canUseDOM = typeof window !== 'undefined' && typeof document !== 'undefined';

function run() {
	const container = document.getElementById('app');
	const root = createRoot(container);
	Location.listen(location => {
		route(location.pathname, component => root.render(component));
	});
}

if (canUseDOM) {
	// Run the application when both DOM is ready and page content is loaded
	if (
		['complete', 'loaded', 'interactive'].includes(document.readyState) &&
		document.body
	) {
		run()
	} else {
		document.addEventListener('DOMContentLoaded', run, false)
	}
}

export { route, routes };
export default { route, routes };
