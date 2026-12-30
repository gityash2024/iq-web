import type { Metadata } from 'next';
import { TeamExperience } from '../components/TeamExperience';
import '../gallery/gallery.css';
import '../components/team-gallery.css';

export const metadata: Metadata = {
  title: 'Team',
  description: 'Meet the people behind ImagingIQ and the leaders guiding our work.',
};

export default function Team() {
  return <TeamExperience />;
}
