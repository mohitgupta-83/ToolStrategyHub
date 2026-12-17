import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Marketing ROI Calculator',
    description: 'Calculate Marketing ROI, ROAS, and net campaign profit across acquisition channels.',
    path: '/tools/marketing-roi-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
