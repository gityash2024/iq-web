import type { Metadata } from 'next';
import { PreviewServicePage } from '../components/PreviewServicePage';
export const metadata: Metadata = { title: 'Technology & PACS', description: 'Illustrative staging page for ImagingIQ technology and PACS capabilities.' };
export default function Page() { return <PreviewServicePage kind="technology-pacs" />; }
