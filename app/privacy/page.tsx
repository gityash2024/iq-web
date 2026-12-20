import type { Metadata } from 'next'; import { LegalPage } from '../components/Legal'; export const metadata: Metadata = { title: 'Privacy Policy', description: 'How ImagingIQ handles your data.' }; export default function Page(){return <LegalPage label="Privacy policy" title="How we handle your data." intro="We design for privacy, transparency, and accountable handling of information." sections={[
{title:'Overview',body:['This notice describes how ImagingIQ handles information when you visit this website, contact us, or engage with our services.']},
{title:'Information we process',body:['We may process contact details you submit, business information you share, and technical information needed to operate and improve the website.']},
{title:'PHI handling',body:['Clinical deployments require specific safeguards, agreements, and access controls. Please do not submit protected health information through the public website.']},
{title:'Sub-processors',body:['We use service providers to support hosting, communication, and website operations. Applicable agreements and controls govern their access.']},
{title:'Retention',body:['We retain information for as long as needed for the stated purpose, legal obligations, and legitimate business records.']},
{title:'Your rights',body:['You may contact us to ask about access, correction, deletion, or other rights that apply to your information.']}
]}/>}
