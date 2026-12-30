import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles, Zap, Search, Check, FileText, Upload, Download, LockKeyhole, MoveUpRight } from 'lucide-react';
import { allTools, categories, faqs } from '../data/tools';
import ToolCard from '../components/ToolCard';

export default function Home() {
  const [query, setQuery] = useState('');
  const [activeFaq, setActiveFaq] = useState(0);
  const filtered = useMemo(() => allTools.filter(t => t.title.toLowerCase().includes(query.toLowerCase())), [query]);
  return <>
    <section className="hero-section">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-light"><i/> YOUR DOCUMENTS, IN GOOD HANDS</span>
          <h1>Make every document<br/><em>feel effortless.</em></h1>
          <p className="hero-lead">A considered collection of PDF tools for the work that matters. Organize, convert, refine and protect — all in one calm workspace.</p>
          <div className="hero-actions"><Link to="/tools" className="button button-gold">Explore all tools <ArrowUpRight size={17}/></Link><a href="#how-it-works" className="text-link text-link-light">See how it works <ArrowRight size={16}/></a></div>
          <div className="hero-assurances"><span><ShieldCheck size={16}/> Private by design</span><span><Zap size={16}/> Simple workflow</span><span><Sparkles size={16}/> 27 useful tools</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of organized PDF documents">
          <div className="art-glow"/>
          <div className="art-back-card"><span className="art-label">DOCUMENT / 02</span><div className="art-lines"><i/><i/><i/><i/></div><div className="art-seal">IST</div></div>
          <div className="art-main-card"><div className="art-card-top"><span className="pdf-chip">PDF</span><span className="art-dots">•••</span></div><div className="art-document"><div className="art-doc-title"/><div className="art-doc-line wide"/><div className="art-doc-line"/><div className="art-doc-line short"/><div className="art-doc-block"><i/><i/><i/></div><div className="art-doc-line wide"/></div><div className="art-card-bottom"><span><b>01</b> / DOCUMENT</span><span className="art-check"><Check size={14}/></span></div></div>
          <div className="floating-note"><span className="floating-note-icon"><Check size={15}/></span><span><b>All in order</b><small>Ready when you are</small></span></div>
          <div className="art-caption">A LITTLE MORE ORDER.<br/>A LOT MORE CLARITY.</div>
        </div>
      </div>
      <div className="hero-bottom wrap"><span>DESIGNED FOR YOUR EVERYDAY DOCUMENT WORK</span><span className="hero-bottom-line"/></div>
    </section>

    <section className="trust-strip"><div className="wrap trust-inner"><span>ONE WORKSPACE, MANY POSSIBILITIES</span><div><b>27</b> purposeful tools</div><div><b>06</b> clear categories</div><div><b>01</b> simple experience</div></div></section>

    <section className="section wrap featured-section">
      <div className="section-heading"><div><span className="eyebrow">THE EVERYDAY ESSENTIALS</span><h2>Good work starts<br/><em>with the right tools.</em></h2></div><Link className="underlined-link" to="/tools">View all 27 tools <ArrowUpRight size={16}/></Link></div>
      <div className="featured-grid">{allTools.filter(t => ['merge-pdf','compress-pdf','pdf-to-word','sign-pdf'].includes(t.slug)).map(t => <ToolCard key={t.slug} tool={t}/>)}</div>
    </section>

    <section className="finder-section"><div className="wrap finder-wrap"><div className="finder-intro"><span className="eyebrow">FIND YOUR NEXT STEP</span><h2>What do you need<br/><em>to get done?</em></h2><p>Start with a task. We'll take you to the right place.</p></div><div className="finder-box"><label htmlFor="tool-search"><Search size={19}/><input id="tool-search" placeholder="Try “merge”, “compress” or “sign”" value={query} onChange={e => setQuery(e.target.value)}/><kbd>⌘ K</kbd></label><div className="finder-results">{(query ? filtered : allTools.slice(0,5)).slice(0,6).map(t => <ToolCard key={t.slug} tool={t} compact/>)}{query && filtered.length === 0 && <p className="empty-state">No matching tools. Try another search.</p>}</div><span className="finder-hint">POPULAR: <button onClick={() => setQuery('merge')}>MERGE</button><button onClick={() => setQuery('compress')}>COMPRESS</button><button onClick={() => setQuery('sign')}>SIGN</button></span></div></div></section>

    <section className="section wrap categories-section"><div className="section-heading"><div><span className="eyebrow">A PLACE FOR EVERY PAGE</span><h2>Six ways to make<br/><em>documents work better.</em></h2></div><p className="section-aside">A focused toolkit for the small tasks and important details that keep work moving.</p></div><div className="category-grid">{categories.map((cat, i) => <div className="category-card" key={cat.name}><div className="category-top"><span className="category-number">0{i+1}</span><span className="category-count">{cat.tools.length.toString().padStart(2,'0')} TOOLS</span></div><h3>{cat.name}</h3><p>{cat.note}</p><div className="category-links">{cat.tools.slice(0,3).map(t => <Link key={t[2]} to={`/tools/${t[2]}`}>{t[0]} <ArrowUpRight size={13}/></Link>)}</div><Link className="category-more" to="/tools">Explore category <ArrowRight size={15}/></Link></div>)}</div></section>

    <section className="process-section" id="how-it-works"><div className="wrap"><div className="process-heading"><span className="eyebrow eyebrow-light">NO FUSS. JUST FLOW.</span><h2>Three steps.<br/><em>Then back to your day.</em></h2></div><div className="process-grid"><div className="process-step"><span className="step-number">01</span><span className="step-icon"><FileText/></span><h3>Choose your tool</h3><p>Find the task you need. Your workspace is ready when you are.</p></div><div className="process-step"><span className="step-number">02</span><span className="step-icon"><Upload/></span><h3>Add your document</h3><p>Bring in your file and adjust the options to suit your work.</p></div><div className="process-step"><span className="step-number">03</span><span className="step-icon"><Download/></span><h3>Take your result</h3><p>Review the finished document and download it to your device.</p></div></div></div></section>

    <section className="privacy-section" id="privacy"><div className="wrap privacy-grid"><div className="privacy-emblem"><div className="emblem-ring"><LockKeyhole size={35}/><span>PRIVATE<br/>BY DESIGN</span></div><div className="emblem-orbit"/></div><div className="privacy-copy"><span className="eyebrow">YOUR FILE. YOUR BUSINESS.</span><h2>Privacy isn't an extra.<br/><em>It's part of the work.</em></h2><p>Documents can hold the details that matter most. The service is designed around private, temporary file handling — not a public file history.</p><ul><li><Check size={16}/> Private temporary processing</li><li><Check size={16}/> No public file history</li><li><Check size={16}/> Clear information about file handling</li></ul><Link to="/privacy" className="underlined-link">Read about privacy <ArrowUpRight size={16}/></Link></div></div></section>

    <section className="section wrap faq-section"><div className="section-heading"><div><span className="eyebrow">A FEW GOOD ANSWERS</span><h2>Questions, <em>considered.</em></h2></div><p className="section-aside">A little clarity before you get started.</p></div><div className="faq-list">{faqs.map(([q,a],i) => <div className={`faq-item ${activeFaq===i?'faq-active':''}`} key={q}><button onClick={() => setActiveFaq(activeFaq===i?-1:i)}><span><i>0{i+1}</i>{q}</span><b>{activeFaq===i?'−':'+'}</b></button>{activeFaq===i && <p>{a}</p>}</div>)}</div></section>

    <section className="closing-cta"><div className="wrap closing-inner"><span className="eyebrow eyebrow-light">YOUR NEXT DOCUMENT, SORTED</span><h2>What does your PDF<br/><em>need today?</em></h2><p>Find your tool. Make the change. Get on with your day.</p><Link className="button button-gold" to="/tools">Explore the toolkit <ArrowUpRight size={17}/></Link><span className="cta-watermark">IST</span></div></section>
  </>;
}