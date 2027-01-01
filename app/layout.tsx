import type { Metadata, Viewport } from 'next';
import { profile } from '@/lib/portfolio';
import './globals.css';
import './journey.css';

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {default:'Roshan Kumar — Software Engineer',template:'%s | Roshan Kumar'},
  description:'Roshan Kumar, frontend and full-stack software engineer designing scalable interfaces, AI-powered workflows and enterprise applications.',
  applicationName:'Roshan Kumar Portfolio',
  alternates:{canonical:'/'},
  keywords:['Roshan Kumar','Software Engineer','Frontend Developer','React','Next.js','TypeScript','Angular','Full Stack','AI workflows'],
  openGraph:{type:'website',locale:'en_IN',url:profile.url,siteName:'Roshan Kumar',title:'Roshan Kumar — Software Engineer',description:'Selected work across frontend engineering, enterprise systems, Web3 and AI workflows.',images:[{url:'/social-preview.png',width:1200,height:630,alt:'Roshan Kumar portfolio'}]},
  twitter:{card:'summary_large_image',title:'Roshan Kumar — Software Engineer',description:'Interfaces, enterprise systems and intelligent workflows.',images:['/social-preview.png']},
  icons:{icon:'/favicon.png'},
};
export const viewport: Viewport = {width:'device-width',initialScale:1,themeColor:'#090c12'};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><a href="#main" className="skip-link">Skip to content</a>{children}</body></html>;
}
