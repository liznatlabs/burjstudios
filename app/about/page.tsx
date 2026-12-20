import type { Metadata } from 'next';
import About from '@/components/About';
import CallToAction from '@/components/CallToAction';
import Why from '@/components/Why';

export const metadata: Metadata = {
  title: 'About',
  description: 'Who we are: a creative production and digital marketing company in Bangalore, founded by film director Faizu Ahmed.',
};

export default function AboutPage() {
  return (
    <>
      <About first />
      <Why n="02" />
      <CallToAction />
    </>
  );
}
