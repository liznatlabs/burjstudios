import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import Work from '@/components/Work';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Showreel and the formats Burj Studios produces: commercials, corporate films, reels, documentaries, lyrical videos and motion posters.',
};

export default function WorkPage() {
  return (
    <>
      <Work n="01" first />
      <CallToAction />
    </>
  );
}
