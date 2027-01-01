import { ArrowUp } from 'lucide-react';
import { profile } from '@/lib/portfolio';
export function Footer(){return <footer className="site-footer shell"><a className="footer-brand" href="/"><span className="brand-symbol small"><span>R</span><i/></span> Roshan Kumar</a><span>{profile.location} · © 2027</span><a className="back-top" href="#top">Back to top <ArrowUp size={15}/></a></footer>}
