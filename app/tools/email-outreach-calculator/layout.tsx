import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Email Outreach Revenue Calculator',
    description: 'Model cold email domain capacity, reply rates, booked meetings, and expected deal revenue instantly.',
    path: '/tools/email-outreach-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
