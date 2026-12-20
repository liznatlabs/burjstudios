import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import Process from '@/components/Process';
import ServiceTabs from '@/components/ServiceTabs';
import Slate from '@/components/Slate';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Fourteen services under one roof: digital marketing, social media, video production, TVC and ad films, weddings, photography, post-production, branding, websites and SaaS, events and AI production.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="sec sec--first services" id="camera">
        <Slate n="01" label="Camera" note="What we do" />
        <h2 className="h2 reveal">
          Fourteen services. <em>One</em> team.
        </h2>
        <ServiceTabs />
        <Process />
      </section>
      <CallToAction />
    </>
  );
}
