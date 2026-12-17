import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Shopify Profit Calculator',
    description: 'Calculate true Shopify store net profit by factoring in COGS, transaction fees, ad spend, and returns.',
    path: '/tools/shopify-profit-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
