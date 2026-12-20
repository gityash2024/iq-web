import type { Metadata } from 'next'; import { LegalPage } from '../components/Legal'; export const metadata: Metadata = { title: 'Terms of Service', description: 'The terms ImagingIQ operates under.' }; export default function Page(){return <LegalPage label="Terms of service" title="The terms we operate under." intro="These terms describe the conditions for using this website and engaging with ImagingIQ." sections={[
{title:'Agreement',body:['By accessing this website, you agree to use it in accordance with applicable law and these terms.']},
{title:'Acceptable use',body:['Do not misuse the website, attempt to disrupt its operation, or use it to transmit harmful or unlawful material.']},
{title:'Clinical-use disclaimer',body:['Website content is informational and does not replace professional medical judgment, diagnosis, or treatment.']},
{title:'Intellectual property',body:['The website, brand, and original content are owned by ImagingIQ or used under permission.']},
{title:'Limitation of liability',body:['The website is provided as available. Applicable agreements and law govern any limitation of liability.']},
{title:'Termination',body:['We may restrict access where necessary to protect the website, our systems, or other users.']},
{title:'Governing law',body:['Applicable law and any signed agreement govern the relationship between the parties.']}
]}/>}
