import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Meeting ROI Calculator',
    description: 'Calculate the true hourly cost of recurring meetings based on attendee salaries and opportunity cost.',
    path: '/tools/meeting-roi-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
