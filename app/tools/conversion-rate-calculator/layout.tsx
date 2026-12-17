import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Conversion Rate Calculator',
    description: 'Calculate funnel conversion rate, revenue per visitor, and uplift sensitivity from visitors and goals achieved.',
    path: '/tools/conversion-rate-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
