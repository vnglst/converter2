//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import { describe, it } from 'mocha';
import { expect } from 'chai';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import PriceOutput from '../components/App/Converter/PriceOutput.jsx';

describe('Testing PriceOutput component', () => {

 const output = renderToStaticMarkup(
  createElement(PriceOutput, { priceStr: '€ 0.20', priceLabel: 'Per word' })
 );

 it('should contain a form-group div', () => {
  expect(output).to.match(/^<div class="form-group">/);
 });

 it('with the price and label', () => {
  expect(output).to.contain('€ 0.20');
  expect(output).to.contain('Per word');
 });

});
