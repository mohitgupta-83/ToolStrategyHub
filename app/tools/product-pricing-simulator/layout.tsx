import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Product Pricing Simulator',
    description: 'Calculate suggested product pricing and margin tiers to achieve target gross profit.',
    path: '/tools/product-pricing-simulator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
