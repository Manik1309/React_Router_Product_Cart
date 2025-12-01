import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Header = ({ cart }) => {
  return (
    <header className="w-full h-20 bg-gray-400 flex items-center justify-between px-5 font-bold">
      <div>  <Link to="/" className="text-black hover:underline">
              <img src={logo} alt="Logo" className="h-18 rounded-full w-auto" />
            </Link></div>

      <nav>
        <ul className="inline-flex items-center gap-4">
          <li>
            <Link to="/" className="text-black hover:underline">
              Home
            </Link>
          </li>
          <li>
            <Link to="/cart" className="text-black hover:underline flex items-center gap-2">
              <span className="inline-block h-6 w-6 rounded-full bg-black text-white text-xs font-bold flex items-center text-center justify-center">
                {cart.length}
              </span>
              View Cart
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
