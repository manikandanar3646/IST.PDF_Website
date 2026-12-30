import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import Logo from './Logo';

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="header-inner">
      <Logo />
      <nav className={`main-nav ${open ? 'nav-open' : ''}`}>
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/tools" onClick={() => setOpen(false)}>All tools</NavLink>
        <a href="/#how-it-works" onClick={() => setOpen(false)}>How it works</a>
        <a href="/#privacy" onClick={() => setOpen(false)}>Your privacy</a>
      </nav>
      <div className="header-actions">
        <Link className="button button-dark button-small" to="/tools">Explore tools <ArrowUpRight size={15}/></Link>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>;
}