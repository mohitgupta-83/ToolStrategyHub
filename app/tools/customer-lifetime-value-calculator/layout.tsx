import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Customer Lifetime Value Calculator',
    description: 'Calculate Customer Lifetime Value (LTV) and LTV/CAC ratio to evaluate SaaS and eCommerce unit economics.',
    path: '/tools/customer-lifetime-value-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
