//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import Fonts from '../Fonts/Fonts.js';
import config from '../../config.js';

const bootswatchCDN =
	'https://cdnjs.cloudflare.com/ajax/libs/bootswatch/3.3.6/flatly/bootstrap.min.css';

function Html({ title, description, body, debug }) {
	const version = Date.now();
	return (
		<html className="no-js" lang="">
			<head>
				<meta charSet="utf-8" />
				<meta httpEquiv="X-UA-Compatible" content="IE=edge" />
				<title>{title || config.title}</title>
				<meta name="description" content={description || config.description} />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="stylesheet" href={bootswatchCDN} />
				<link rel="stylesheet" href={'/app.css?' + version} />
				<script src={'/app.js?' + version} />
				{!debug && (
					<script
						defer
						data-domain={config.plausibleDomain}
						src={config.plausibleSrc}
					/>
				)}
			</head>
			<body>
				<div id="app" dangerouslySetInnerHTML={{ __html: body }} />
				<Fonts />
			</body>
		</html>
	)
}

export default Html
