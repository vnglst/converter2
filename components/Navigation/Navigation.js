//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import './Navigation.scss';
import Link from '../Link/Link.js';
import logoImg from '../App/img/logo-vangilst-38x42.png';

function Navigation() {
  return (
    <div className="Header">
      <span className="Logo">
        <Link to="/">
          <img src={logoImg} className="Logo-img" alt="Logo Van Gilst Übersetzungen"/>
        </Link>
      </span>
      <ul className="Navigation" role="menu">
        <li className="Navigation-item">
          <Link className="Navigation-link" to="/">Home</Link>
        </li>
        <li className="Navigation-item">
          <Link className="Navigation-link" to="/about">About</Link>
        </li>
      </ul>
    </div>
  );
}

export default Navigation;
