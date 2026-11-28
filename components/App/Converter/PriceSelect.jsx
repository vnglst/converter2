//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import { useId } from 'react';
import * as utils from '../utils/utils.js';

export default function PriceSelect({ priceOptions, priceLabel, currentPrice, onPriceChange }) {
  const id = `priceSelect-${useId().replace(/:/g, '')}`;
  return (
    <div className="form-group">
      <label className="col-sm-3 control-label" htmlFor={id}>
        {priceLabel}
      </label>
      <div className="col-sm-9">
        <select
          value={currentPrice}
          onChange={event => onPriceChange(event.target.value)}
          className="form-control"
          id={id}>
          {priceOptions.map((priceOption, i) => (
            <option key={i} value={priceOption}>
              {utils.priceToEuroString(priceOption)}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
