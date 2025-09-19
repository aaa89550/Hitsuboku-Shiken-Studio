import React from 'react';
import Header from './Header';
import Footer from './Footer';

function PageLayout({ children }) {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default PageLayout;
