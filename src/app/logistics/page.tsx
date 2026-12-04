import type { Metadata } from 'next';
import LogisticsView from '@/components/pages/LogisticsView';

export const metadata: Metadata = {
  title: 'Libya Tourist e-Visa, LOI, Airports & Corridor Map (2026 Guide)',
  description:
    'How to visit Libya in 2026: operator sponsorship, Letter of Invitation (LOI), official evisa.gov.ly steps, interactive guided corridor map, airport statuses, and a 4-step readiness checker.',
  alternates: { canonical: '/logistics' },
};

export default function LogisticsPage() {
  return <LogisticsView />;
}
