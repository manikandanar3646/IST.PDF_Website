import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, X, Plus } from 'lucide-react';

export default function UploadPanel({ multiple = true }) {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const addFiles = incoming => setFiles(old => [...old, ...Array.from(incoming || [])].slice(0, multiple ? 30 : 1));
  const remove = index => setFiles(old => old.filter((_, i) => i !== index));
  return <div className="upload-shell">
    <input ref={inputRef} type="file" accept="application/pdf,.pdf" multiple={multiple} hidden onChange={e => addFiles(e.target.files)}/>
    <div className={`dropzone ${dragging ? 'dropzone-active' : ''}`} onDragOver={e => {e.preventDefault();setDragging(true)}} onDragLeave={() => setDragging(false)} onDrop={e => {e.preventDefault();setDragging(false);addFiles(e.dataTransfer.files)}} onClick={() => inputRef.current?.click()} role="button" tabIndex="0" onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}>
      <span className="upload-icon"><UploadCloud size={25}/></span>
      <strong>Drop your PDF {multiple ? 'files' : 'file'} here</strong>
      <span>or <u>browse from your device</u></span>
      <small>PDF files · Up to 50 MB total (reference limit)</small>
    </div>
    {files.length > 0 && <div className="selected-files"><div className="selected-heading"><strong>Selected files</strong><button onClick={() => setFiles([])}>Clear all</button></div>
      {files.map((file, i) => <div className="file-row" key={`${file.name}-${i}`}><FileText size={18}/><span>{file.name}<small>{(file.size / 1024 / 1024).toFixed(2)} MB</small></span><button onClick={() => remove(i)} aria-label="Remove file"><X size={16}/></button></div>)}
      <button className="add-more" onClick={() => inputRef.current?.click()}><Plus size={15}/> Add more files</button>
      <p className="inline-note">UI preview only — processing will be connected after the backend API is confirmed.</p>
    </div>}
  </div>;
}