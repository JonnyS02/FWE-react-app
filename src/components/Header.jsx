import React from 'react';
import Navigation from './Navigation';

function Header() {
  return (
    <header className="bg-white border-bottom shadow">
      <div className="container">
        <h1 className="py-3 text-dark">Meine React App</h1>
        <Navigation />
      </div>
    </header>
  );
}

export default Header;