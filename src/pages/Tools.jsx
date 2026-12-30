import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { allTools, categories } from '../data/tools';
import ToolCard from '../components/ToolCard';

export default function Tools() {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('All tools');
  const visible = useMemo(() => allTools.filter(t => (category==='All tools'||t.category===category) && `${t.title} ${t.description}`.toLowerCase().includes(query.toLowerCase())),[query,category]);
  return <div className="inner-page"><section className="inner-hero"><div className="wrap"><span className="eyebrow">THE COMPLETE TOOLKIT</span><h1>Every task has<br/><em>a better way.</em></h1><p>Twenty-seven considered tools. One straightforward place to get things done.</p></div></section><section className="wrap tools-directory"><div className="directory-toolbar"><div className="directory-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the toolkit..."/></div><span className="result-count">{visible.length} TOOLS</span></div><div className="filter-row"><button className={category==='All tools'?'filter-active':''} onClick={()=>setCategory('All tools')}>All tools <span>27</span></button>{categories.map(c=><button key={c.name} className={category===c.name?'filter-active':''} onClick={()=>setCategory(c.name)}>{c.name}<span>{c.tools.length}</span></button>)}</div><div className="directory-grid">{visible.map(t=><ToolCard key={t.slug} tool={t}/>)}</div>{visible.length===0&&<div className="empty-state">No tools found. Try a different search or category.</div>}</section></div>;
}