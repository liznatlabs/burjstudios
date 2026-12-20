import type { Metadata } from 'next';
import Contact from '@/components/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a project with Burj Studios. Message us on WhatsApp at +91 91130 63817 or email burjstudio07@gmail.com.',
};

export default function ContactPage() {
  return <Contact />;
}
