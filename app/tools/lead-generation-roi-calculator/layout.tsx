import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Lead Generation ROI Calculator',
    description: 'Calculate Lead Generation ROI, cost per qualified lead, and forecast pipeline revenue.',
    path: '/tools/lead-generation-roi-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
