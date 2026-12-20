import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import Rates from '@/components/Rates';

export const metadata: Metadata = {
  title: 'Rates',
  description: 'Where budgets start for Instagram Reels, long-format films and commercial TVC ads. Every service is customised to your brief.',
};

export default function RatesPage() {
  return (
    <>
      <Rates />
      <CallToAction />
    </>
  );
}
