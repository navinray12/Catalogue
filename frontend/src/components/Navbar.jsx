import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useWishlistStore } from '../utils/store';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { items } = useWishlistStore();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const navClass = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    scrolled || !isHome
      ? 'bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-sm'
      : 'bg-transparent'
  }`;

  const linkColor = scrolled || !isHome ? 'text-stone-500 hover:text-amber-600' : 'text-white/80 hover:text-white';

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="font-serif text-2xl font-semibold text-amber-500 tracking-widest">
          Sha<em className="text-rose-800 not-italic">gun</em>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 list-none">
          {[['/', 'Home'], ['/catalogue', 'Catalogue'], ['/about', 'About'], ['/contact', 'Contact']].map(([path, label]) => (
            <li key={path}>
              <NavLink
                to={path}
                end
                className={({ isActive }) =>
                  `text-xs font-medium tracking-[2px] uppercase transition-colors ${
                    isActive ? 'text-amber-500' : linkColor
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="flex items-center gap-3">
          <Link
            to="/wishlist"
            className="flex items-center gap-1.5 border border-amber-500 text-amber-600 px-4 py-1.5 text-xs tracking-widest uppercase rounded transition-all hover:bg-amber-500 hover:text-white"
          >
            ❤ Wishlist
            {items.length > 0 && (
              <span className="bg-rose-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[9px]">
                {items.length}
              </span>
            )}
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-amber-100 py-4 px-6 flex flex-col gap-4">
          {[['/', 'Home'], ['/catalogue', 'Catalogue'], ['/about', 'About'], ['/contact', 'Contact'], ['/wishlist', 'Wishlist']].map(([path, label]) => (
            <NavLink key={path} to={path} end className="text-sm text-stone-600 tracking-widest uppercase">
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
