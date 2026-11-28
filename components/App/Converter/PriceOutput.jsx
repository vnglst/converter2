//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import { useId } from 'react';

const PriceOutput = ({priceStr, priceLabel}) => {
		const id = `priceSpan-${useId().replace(/:/g, '')}`;
		return (
				<div className="form-group">
						<label className="col-sm-3 control-label" htmlFor={id}>
								{priceLabel}
						</label>
						<div className="col-sm-9">
								<span className="form-control" id={id} readOnly>
										{priceStr}
								</span>
						</div>
				</div>
		)
};

export default PriceOutput;
