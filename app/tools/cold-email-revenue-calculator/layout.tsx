import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Cold Email Revenue Calculator',
    description: 'Estimate closed deals, total pipeline revenue, CAC, and ROI for outbound cold email campaigns.',
    path: '/tools/cold-email-revenue-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
