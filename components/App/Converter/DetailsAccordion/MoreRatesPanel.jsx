//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import PriceOutput from '../PriceOutput.jsx';

const MoreRatesPanel = ({charPriceStr, pagePriceStr, hourPriceStr, dayPriceStr}) => (
		<form className="form-horizontal">
				<PriceOutput priceStr={charPriceStr} priceLabel="Per character"/>
				<PriceOutput priceStr={pagePriceStr} priceLabel="Per page"/>
				<PriceOutput priceStr={hourPriceStr} priceLabel="Per hour"/>
				<PriceOutput priceStr={dayPriceStr} priceLabel="Per day"/>
		</form>
)

export default MoreRatesPanel;
