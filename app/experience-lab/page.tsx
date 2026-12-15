import type { Metadata } from 'next';
import ExperienceLab from './ExperienceLab';

export const metadata: Metadata = {
  title: 'NXT Experience Lab',
  robots: { index: false, follow: false },
};

export default function ExperienceLabPage() {
  return <ExperienceLab />;
}
