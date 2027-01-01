'use client';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '@/lib/portfolio';
const nav = [{label:'Work',href:'/#work'},{label:'Experience',href:'/#experience'},{label:'Expertise',href:'/#expertise'},{label:'About',href:'/#about'}];
export function Header() {
  const [open,setOpen]=useState(false);
  return <header className="site-header">
    <div className="shell header-inner">
      <a href="/" className="wordmark" aria-label="Roshan Kumar home"><span className="brand-symbol"><span>R</span><i/></span><span>roshan<span className="wordmark-dot">.</span></span></a>
      <nav className={open?'navigation navigation-open':'navigation'} aria-label="Main navigation" id="main-navigation">
        {nav.map(n=><a key={n.href} href={n.href} onClick={()=>setOpen(false)}>{n.label}</a>)}
      </nav>
      <a className="header-contact" href={'mailto:'+profile.email}>Let’s talk <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>;
}
