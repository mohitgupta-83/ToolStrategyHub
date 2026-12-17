import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Market Opportunity Calculator',
    description: 'Calculate TAM, SAM, and SOM to quantify true addressable market opportunity for your product.',
    path: '/tools/market-opportunity-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
