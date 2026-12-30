import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Layers, RefreshCw, Shield, Pencil, Sparkles, Scan, Image, Table2, Presentation, Code, Stamp, Hash, Crop, Minimize2, Archive, Wrench, PenLine, Unlock, Lock, EyeOff, GitCompare, ScanText } from 'lucide-react';

const icons = { merge: Layers, split: FileText, rotate: RefreshCw, organize: Layers, 'file-text': FileText, presentation: Presentation, table: Table2, file: FileText, image: Image, code: Code, scan: ScanText, edit: Pencil, stamp: Stamp, hash: Hash, crop: Crop, minimize: Minimize2, archive: Archive, wrench: Wrench, pen: PenLine, unlock: Unlock, lock: Lock, 'eye-off': EyeOff, 'git-compare': GitCompare };
export default function ToolCard({ tool, compact = false }) {
  const Icon = icons[tool.icon] || FileText;
  return <Link to={`/tools/${tool.slug}`} className={`tool-card ${compact ? 'tool-card-compact' : ''}`}>
    <span className="tool-icon"><Icon size={20} strokeWidth={1.7}/></span>
    <span className="tool-card-copy"><strong>{tool.title}</strong><small>{tool.description}</small></span>
    <ArrowUpRight className="tool-arrow" size={17}/>
  </Link>;
}