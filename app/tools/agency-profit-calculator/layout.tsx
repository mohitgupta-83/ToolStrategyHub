import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Agency Profit Calculator',
    description: 'Calculate agency gross margins, utilization rates, realized hourly rates, and client delivery economics free online.',
    path: '/tools/agency-profit-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
