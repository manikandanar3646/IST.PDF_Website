import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ShieldCheck, Info } from 'lucide-react';
import { allTools } from '../data/tools';
import UploadPanel from '../components/UploadPanel';

export default function ToolPage() {
  const {slug} = useParams();
  const tool = allTools.find(t=>t.slug===slug);
  if (!tool) return <div className="wrap not-found"><h1>Tool not found</h1><Link to="/tools">Return to all tools</Link></div>;
  const single = ['sign-pdf','pdf-to-word','pdf-to-excel','pdf-to-powerpoint','pdf-to-jpg','ocr-pdf','repair-pdf','unlock-pdf'].includes(slug);
  return <div className="inner-page tool-workspace"><div className="wrap"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/tools">All tools</Link><span>/</span><b>{tool.title}</b></div><div className="tool-page-heading"><span className="eyebrow">{tool.category.toUpperCase()} TOOL</span><h1>{tool.title.replace(' PDF','')} <em>{tool.title.includes('PDF')?'PDF':''}</em></h1><p>{tool.description}</p></div><div className="workspace-card"><div className="workspace-top"><div><span className="eyebrow">YOUR WORKSPACE</span><h2>Let's get started.</h2><p>Add a document to begin. You can review your selection before continuing.</p></div><span className="workspace-step">STEP 01 <i/> 03</span></div><UploadPanel multiple={!single}/><div className="workspace-note"><ShieldCheck size={17}/><span><b>Your documents deserve care.</b> Files are handled according to the service's privacy and retention policy.</span></div><div className="workspace-disabled"><button className="button button-dark" disabled>Continue to options <ArrowUpRight size={16}/></button><small>Processing will be enabled when the backend API is connected.</small></div></div><div className="tool-help-row"><Info size={18}/><span>Need a different task? <Link to="/tools">Browse all 27 tools</Link> or return to the <Link to="/">homepage</Link>.</span></div></div></div>;
}