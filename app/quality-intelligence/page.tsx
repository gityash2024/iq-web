import type { Metadata } from 'next';
import { PreviewServicePage } from '../components/PreviewServicePage';
export const metadata: Metadata = { title: 'Quality Intelligence', description: 'Illustrative staging page for IQ Quality Intelligence.' };
export default function Page() { return <PreviewServicePage kind="quality-intelligence" />; }
