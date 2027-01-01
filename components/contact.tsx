'use client';
import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/lib/portfolio';
export function Contact(){
  const [copied,setCopied]=useState(false);
  const copy=async()=>{try{await navigator.clipboard.writeText(profile.email);setCopied(true);window.setTimeout(()=>setCopied(false),2000)}catch{window.location.href='mailto:'+profile.email}};
  return <section className="contact-section shell" id="contact">
    <div className="contact-box"><div className="contact-grid" aria-hidden="true"/>
      <div className="contact-content"><span className="availability"><i/> {profile.availability}</span><h2>Let’s build something<br/>that <em>matters.</em></h2><p>Interested in frontend, full-stack, or engineering opportunities? I’d love to connect.</p>
        <div className="contact-actions"><a className="button primary" href={'mailto:'+profile.email}><Mail size={18}/> Email me <ArrowUpRight size={17}/></a><button className="button ghost" type="button" onClick={copy}>{copied?<Check size={17}/>:<Copy size={17}/>} {copied?'Email copied':'Copy email'}</button></div><a className="contact-address" href={'mailto:'+profile.email}>{profile.email}</a>
      </div>
      <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={22}/><span>GitHub<small>Code & experiments</small></span><ArrowUpRight size={18}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={22}/><span>LinkedIn<small>Professional profile</small></span><ArrowUpRight size={18}/></a><a href={profile.resume} download><Download size={22}/><span>Résumé<small>Download PDF</small></span><ArrowUpRight size={18}/></a></div>
    </div>
  </section>
}
