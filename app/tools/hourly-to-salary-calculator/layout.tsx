import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Hourly To Salary Calculator',
    description: 'Convert hourly wage to equivalent annual salary and vice-versa accounting for vacation, holidays, and taxes.',
    path: '/tools/hourly-to-salary-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
