import React from 'react';
export default function Logo({ footer = false }) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="/" aria-label="IST PDF Studio home">
    <img className="brand-image" src="/assets/logo/logo.svg" alt="IST PDF Studio" onError={e => { e.currentTarget.style.display = 'none'; }} />
    <span className="brand-mark" aria-hidden="true">i<span>.</span></span>
    <span className="brand-copy"><strong>IST <em>PDF Studio</em></strong><small>DOCUMENT WORKSPACE</small></span>
  </a>;
}