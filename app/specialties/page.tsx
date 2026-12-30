import type { Metadata } from 'next';
import { PreviewServicePage } from '../components/PreviewServicePage';
export const metadata: Metadata = { title: 'Specialties', description: 'Illustrative staging page for ImagingIQ subspecialty radiology.' };
export default function Page() { return <PreviewServicePage kind="specialties" />; }
