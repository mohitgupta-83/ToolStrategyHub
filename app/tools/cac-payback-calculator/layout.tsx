import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'CAC Payback Period Calculator',
    description: 'Calculate your Customer Acquisition Cost (CAC) payback period in months and assess capital efficiency.',
    path: '/tools/cac-payback-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
