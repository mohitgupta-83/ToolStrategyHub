import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Outreach Funnel Calculator',
    description: 'Calculate the exact outbound outreach volume needed to hit your revenue target step-by-step.',
    path: '/tools/outreach-funnel-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
