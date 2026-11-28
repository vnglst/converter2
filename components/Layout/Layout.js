//
// Copyright (c) 2016 by Koen van Gilst (@vnglst) | MIT license
//

import './Layout.scss';
import Navigation from '../Navigation/Navigation.js';
import Content from '../Content/Content.js';
import Footer from '../Footer/Footer.js';

function Layout({ children }) {
  return (
    <div className="Layout">
      <Navigation />
      <Content>
        {children}
      </Content>
      <Footer />
    </div>
  );
}

export default Layout;
