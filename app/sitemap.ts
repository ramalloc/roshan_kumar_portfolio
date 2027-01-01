import type { MetadataRoute } from 'next';
import { profile,projects } from '@/lib/portfolio';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {return [{url:profile.url+'/'}, ...projects.map(p=>({url:profile.url+'/work/'+p.slug+'/'}))];}
