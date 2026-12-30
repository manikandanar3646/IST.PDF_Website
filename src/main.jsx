import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,Link,NavLink,useLocation,useSearchParams} from 'react-router-dom';
import {tools,categories,faqs,LIVE} from './data';
import ToolPage from './ToolPage';
import './styles.css';

function Header(){const[open,set]=useState(false);const{pathname}=useLocation();useEffect(()=>{set(false);scrollTo(0,0)},[pathname]);
return <header className="nav"><div className="wrap bar"><Link to="/" className="brand"><img src="/assets/logo/ist-logo.png" alt="Inovate Solution Technology" onError={e=>e.target.hidden=true}/>PDF Studio</Link>
<button className="menu" aria-expanded={open} onClick={()=>set(!open)}>Menu</button>
<nav className={open?'open':''}><NavLink to="/" end>Home</NavLink><NavLink to="/tools">All tools</NavLink><a href="/#faq">Questions</a><Link className="btn gold" to="/tool/merge">Merge a PDF</Link></nav></div></header>}

function Directory(){const[params,setParams]=useSearchParams();const[q,setQ]=useState('');const cat=params.get('category')||'All';
const list=tools.filter(t=>(cat==='All'||t.category===cat)&&(t.name+' '+t.desc).toLowerCase().includes(q.trim().toLowerCase()));
return <section className="wrap section" id="tools"><h2>What do you need to do?</h2>
<input className="search" type="search" aria-label="Find a tool" placeholder="Find a tool, such as compress" value={q} onChange={e=>setQ(e.target.value)}/>
<div className="filters">{['All',...Object.keys(categories)].map(c=><button key={c} aria-pressed={c===cat} onClick={()=>setParams(c==='All'?{}:{category:c},{replace:true,preventScrollReset:true})}>{c}</button>)}</div>
{cat!=='All'&&<p className="muted">{categories[cat]}</p>}
<div className="grid">{list.map(t=><Link key={t.id} to={'/tool/'+t.id} className="card"><small>{t.category}</small><h3>{t.name}</h3><p>{t.desc}</p></Link>)}</div>
{!list.length&&<p>No tool matches “{q}”. Try another word or choose All.</p>}</section>}

const Home=()=><><section className="hero"><div className="wrap split"><div><h1>Every PDF tool you need. One quiet workspace.</h1><p>Merge, convert, sign and secure documents. All 27 tools are free, with no account.</p>
<div className="actions"><Link className="btn gold" to="/tools">Explore all 27 tools</Link><Link className="btn line" to="/tool/merge">Merge a PDF</Link></div></div>
<ul className="stack" aria-label="Example: four files merged into one PDF">{['Bill','ID proof','Certificate','Application.pdf'].map(n=><li key={n}>{n}</li>)}</ul></div></section>
<Directory/>
<section className="band"><div className="wrap section"><h2>Three steps, that is all</h2><ol className="steps">{[['Select a tool','Its settings are already on the page.'],['Upload and customize','Up to 30 files, 50 MB in total.'],['Download','Take the finished file. The temporary copy is deleted.']].map(([a,b])=><li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol></div></section>
<section className="wrap section split"><div><h2>Your file is yours</h2><p>It stays on the server only while the work is done, in a private temporary folder. Contents are never saved in the database.</p><a href={LIVE+'/privacy'}>Read how it works</a></div>
<div id="faq"><h2>Quick answers</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section></>;

const Footer=()=><footer><div className="wrap cols"><div><b>IST PDF Studio</b><p>Free online PDF tools by Inovate Solution Technology, K.Pudur, Madurai.</p></div>
<div><b>Popular tools</b>{['merge','compress','pdf-word','sign'].map(id=><Link key={id} to={'/tool/'+id}>{tools.find(t=>t.id===id).name}</Link>)}</div>
<div><b>PDF Studio</b><Link to="/tools">All tools</Link>{[['About','about'],['Privacy','privacy'],['Conversion engines','system'],['Admin login','admin/login']].map(([n,p])=><a key={p} href={`${LIVE}/${p}`}>{n}</a>)}</div>
<div><b>Contact</b><a href="tel:+917708697677">+91 77086 97677</a><a href="mailto:ist@inovatesolutiontechnology.in">ist@inovatesolutiontechnology.in</a></div></div></footer>;

createRoot(document.getElementById('root')).render(<BrowserRouter><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/tools" element={<Directory/>}/><Route path="/tool/:id" element={<ToolPage/>}/><Route path="*" element={<Directory/>}/></Routes></main><Footer/></BrowserRouter>);
