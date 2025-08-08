import React from 'react';
import Navigation from './Navigation';

function Header() {
  return (
    <header className="bg-dark text-white">
      <div className="container">
        <h1 className="py-3">Meine React App</h1>
        <Navigation />
      </div>
    </header>
  );
}

export default Header;