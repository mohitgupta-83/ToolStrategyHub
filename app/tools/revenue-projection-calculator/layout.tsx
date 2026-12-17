import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Revenue Projection Calculator',
    description: 'Build data-driven 12-month MRR and ARR revenue forecasts using churn, growth, and expense variables.',
    path: '/tools/revenue-projection-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
