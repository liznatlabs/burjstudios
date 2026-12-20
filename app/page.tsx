import About from '@/components/About';
import CallToAction from '@/components/CallToAction';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import ServiceGrid from '@/components/ServiceGrid';
import Why from '@/components/Why';
import Work from '@/components/Work';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <About teaser />
      <ServiceGrid />
      <Work teaser />
      <Why />
      <CallToAction />
    </>
  );
}
