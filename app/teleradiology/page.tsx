import type { Metadata } from 'next';
import { PreviewServicePage } from '../components/PreviewServicePage';
export const metadata: Metadata = { title: 'Global Teleradiology', description: 'Illustrative staging page for ImagingIQ teleradiology services.' };
export default function Page() { return <PreviewServicePage kind="teleradiology" />; }
