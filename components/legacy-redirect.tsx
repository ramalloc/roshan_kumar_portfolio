'use client';
import {useEffect} from 'react';
export function LegacyRedirect({target,label}:{target:string;label:string}){useEffect(()=>{window.location.replace(target)},[target]);return <main className="shell missing-page"><h1>{label}</h1><p>This page has moved to the redesigned portfolio.</p><a className="button primary" href={target}>Continue to {label.toLowerCase()}</a></main>}
