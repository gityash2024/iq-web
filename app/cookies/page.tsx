import type { Metadata } from 'next'; import { LegalPage } from '../components/Legal'; export const metadata: Metadata = { title: 'Cookie Policy', description: 'How ImagingIQ uses cookies.' }; export default function Page(){return <LegalPage label="Cookie policy" title="How we use cookies." intro="We use cookies and similar technologies where needed to keep the site useful and reliable." sections={[
{title:'Categories',body:['Cookies may support essential functions, preferences, measurement, and the improvement of website performance.']},
{title:'Detail',body:['The specific cookies used depend on the services enabled on the site and may change as the website evolves.']},
{title:'Your preferences',body:['You can manage cookies through your browser settings. Some features may work differently if cookies are disabled.']}
]}/>}
