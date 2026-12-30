import type { Metadata } from 'next';
import { PreviewServicePage } from '../components/PreviewServicePage';
export const metadata: Metadata = { title: 'Resources', description: 'Illustrative staging resource hub for ImagingIQ.' };
export default function Page() { return <PreviewServicePage kind="resources" />; }
