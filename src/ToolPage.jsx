import React,{useState} from 'react';
import {useParams,Link,Navigate} from 'react-router-dom';
import {tools} from './data';
import {submitTool} from './api';
const LIMIT=50*1024*1024;

export default function ToolPage(){const{id}=useParams();const tool=tools.find(t=>t.id===id);return tool?<Workspace key={id} tool={tool}/>:<Navigate to="/tools"/>}

function Workspace({tool}){const[files,setFiles]=useState([]),[opts,setOpts]=useState({}),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[result,setResult]=useState(),[drag,setDrag]=useState(false);
const many=tool.max>1;
const ok=f=>tool.accept.split(',').some(a=>a==='image/*'?f.type.startsWith('image/'):f.name.toLowerCase().endsWith(a));
function add(list){const inc=[...list],good=inc.filter(ok),next=many?[...files,...good]:good.length?[good[0]]:files;
 if(next.length>tool.max)return setMsg(`This tool takes up to ${tool.max} files.`);
 if(next.reduce((s,f)=>s+f.size,0)>LIMIT)return setMsg('Files must total 50 MB or less.');
 setFiles(next);setResult();setMsg(good.length<inc.length?'Some files were skipped because their type is not supported.':'')}
const move=(i,d)=>{const n=[...files];[n[i],n[i+d]]=[n[i+d],n[i]];setFiles(n)};
async function run(){setBusy(true);setMsg('');try{setResult(await submitTool(tool.id,files,opts))}catch(e){setMsg(e.message)}setBusy(false)}
return <section className="wrap section"><p><Link to="/tools">All PDF tools</Link> / {tool.name}</p><h1>{tool.name}</h1><p className="muted">{tool.desc}</p>
<div className="work"><div>
<label className={'drop'+(drag?' on':'')} onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);add(e.dataTransfer.files)}}>
<input type="file" accept={tool.accept} multiple={many} onChange={e=>{add(e.target.files);e.target.value=''}}/>
<b>{many?'Choose your files':'Choose your file'}</b><span>or drag and drop here. {tool.accept==='image/*'?'Images':tool.accept.replaceAll(',',', ')}, up to 50 MB total.</span></label>
<ul className="files">{files.map((f,i)=><li key={i+f.name}><span>{f.name}<small>{(f.size/1048576).toFixed(2)} MB</small></span>
{many&&<><button disabled={!i} onClick={()=>move(i,-1)} aria-label="Move up">↑</button><button disabled={i===files.length-1} onClick={()=>move(i,1)} aria-label="Move down">↓</button></>}
<button onClick={()=>{setFiles(files.filter((_,x)=>x!==i));setResult()}} aria-label={'Remove '+f.name}>×</button></li>)}</ul>
{tool.workspace&&<div className="preview">The page workspace will appear here once it is connected to the backend.</div>}</div>
<aside><h2>Set it up</h2>{(tool.options||[]).map(o=><label key={o.name}>{o.label}{o.choices?<select onChange={e=>setOpts({...opts,[o.name]:e.target.value})}>{o.choices.map(c=><option key={c}>{c}</option>)}</select>:<input type={o.type||'text'} onChange={e=>setOpts({...opts,[o.name]:e.target.value})}/>}</label>)}
<button className="btn forest" disabled={files.length<tool.min||busy} onClick={run}>{busy?'Working…':tool.name}</button>
{files.length<tool.min&&<p className="muted">Add {tool.min===2?'two files':'a file'} to continue.</p>}
<p role="status">{msg}</p>{result&&<a className="btn gold" href={result.url} download={result.filename}>Download</a>}
<p className="muted">Files are kept in private temporary storage, never in the database.</p></aside></div></section>}
