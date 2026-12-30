import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-top wrap">
      <div className="footer-brand-block"><Logo footer/><p>A thoughtful workspace for the documents that move your day forward.</p></div>
      <div className="footer-column"><h4>Workspace</h4><Link to="/tools">All PDF tools</Link><Link to="/tools/merge-pdf">Merge PDF</Link><Link to="/tools/compress-pdf">Compress PDF</Link><Link to="/tools/pdf-to-word">PDF to Word</Link></div>
      <div className="footer-column"><h4>Company</h4><Link to="/about">About IST</Link><Link to="/privacy">Privacy</Link><a href="mailto:ist@inovatesolutiontechnology.in">Contact</a></div>
      <div className="footer-contact"><span className="eyebrow">NEED A HAND?</span><a href="mailto:ist@inovatesolutiontechnology.in">ist@inovatesolutiontechnology.in <ArrowUpRight size={15}/></a><a href="tel:+917708697677">+91 77086 97677</a></div>
    </div>
    <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} Inovate Solution Technology</span><span>Made for clarity. Built for everyday work.</span><span className="footer-location">K.Pudur, Madurai, India</span></div>
  </footer>;
}