import { GalleryExperience } from '../components/GalleryExperience';
import './gallery.css';

export const metadata = {
  title: 'Gallery',
  description: 'A visual record of ImagingIQ people, products and progress.',
};

export default function Gallery() {
  return <GalleryExperience />;
}
