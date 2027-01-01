import { LegacyRedirect } from '@/components/legacy-redirect';
export const metadata={robots:{index:false,follow:true}};
export default function Redirect(){return <LegacyRedirect target="/#contact" label="Contact"/>}
