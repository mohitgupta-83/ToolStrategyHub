import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'SaaS Validation Tool',
    description: 'Score your SaaS idea across 8 dimensions including urgency, willingness to pay, feasibility, and distribution.',
    path: '/tools/saas-validation-tool',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
