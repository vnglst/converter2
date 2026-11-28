//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import { Component } from 'react';

export default class extends Component {

  render() {
    return (
      <div className="Content">
        <h1>Error</h1>
        <pre>{
          this.props.error ?
            this.props.error.message + '\n\n' + this.props.error.stack :
            'A critical error occurred.'
        }</pre>
      </div>
    );
  }

}
