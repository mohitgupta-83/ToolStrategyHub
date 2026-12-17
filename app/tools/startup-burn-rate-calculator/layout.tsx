import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Startup Burn Rate Calculator',
    description: 'Calculate gross burn, net monthly burn rate, and exact cash runway in months.',
    path: '/tools/startup-burn-rate-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
