import type { Metadata } from 'next';
import { PreviewServicePage } from '../components/PreviewServicePage';
export const metadata: Metadata = { title: 'AI & Intelligence', description: 'Illustrative staging page for ImagingIQ AI-assisted workflows.' };
export default function Page() { return <PreviewServicePage kind="ai-intelligence" />; }
