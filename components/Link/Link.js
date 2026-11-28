//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import { Component } from 'react';
import './Link.scss';
import Location from '../../core/Location.js';

function isLeftClickEvent(event) {
  return event.button === 0;
}

function isModifiedEvent(event) {
  return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
}

class Link extends Component {

  handleClick = event => {
    let allowTransition = true;
    let clickResult;

    if (this.props.onClick) {
      clickResult = this.props.onClick(event);
    }

    if (isModifiedEvent(event) || !isLeftClickEvent(event)) {
      return;
    }

    if (clickResult === false || event.defaultPrevented === true) {
      allowTransition = false;
    }

    event.preventDefault();

    if (allowTransition) {
      const link = event.currentTarget;
      Location.pushState(
        this.props.state || null,
        this.props.to || (link.pathname + link.search));
    }
  };

  render() {
    const { to, children, state, onClick, ...props } = this.props;
    return <a {...props} href={to} onClick={this.handleClick}>{children}</a>;
  }

}

export default Link;
