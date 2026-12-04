import type { Metadata } from 'next';
import ContactPanel from '@/components/interactive/ContactPanel';

export const metadata: Metadata = {
  title: 'Contact editorial desk, travel info & help',
  description:
    'Contact The Libya Guide editorial desk at radwandoufan@gmail.com for factual corrections, travel information, verified trip reports, or website help.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return <ContactPanel />;
}
