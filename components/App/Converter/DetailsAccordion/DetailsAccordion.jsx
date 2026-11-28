//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import { useId, useState } from 'react';

import MoreRatesPanel from './MoreRatesPanel.jsx';
import DetailsPanel from './DetailsPanel.jsx';

const DetailsAccordion = ({priceOutput}) => {
		const [activeKey, setActiveKey] = useState(null);
		const uid = useId().replace(/:/g, '');
		const moreId = `details-more-${uid}`;
		const detailsId = `details-details-${uid}`;
		const toggle = (key) => (event) => {
				event.preventDefault();
				setActiveKey(activeKey === key ? null : key);
		};
		const panelClass = (key) => (
				activeKey === key ? 'panel-collapse collapse in' : 'panel-collapse collapse'
		);
		const renderPanel = ({key, id, heading, title}) => (
				<div className="panel panel-default">
						<div className="panel-heading" role="tab" id={`${id}-heading`}>
								<h4 className="panel-title">
										<a
											role="button"
											href={`#${id}`}
											aria-expanded={activeKey === key}
											aria-controls={id}
											onClick={toggle(key)}>
												{title}
										</a>
								</h4>
						</div>
						<div
							id={id}
							className={panelClass(key)}
							role="tabpanel"
							aria-labelledby={`${id}-heading`}>
								<div className="panel-body">
										{heading}
								</div>
						</div>
				</div>
		);
		return (
				<div className="panel-group" id={`details-accordion-${uid}`} role="tablist" aria-multiselectable="false">
						{renderPanel({
								key: 'more',
								id: moreId,
								heading: <MoreRatesPanel {...priceOutput}/>,
								title: 'More rates'
						})}
						{renderPanel({
								key: 'details',
								id: detailsId,
								heading: <DetailsPanel {...priceOutput}/>,
								title: detailsHeader(priceOutput)
						})}
				</div>
		)
}

const detailsHeader = (priceOutput) => ('Details for ' + priceOutput.sourceLang)

export default DetailsAccordion;
