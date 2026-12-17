import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Break-Even Calculator',
    description: 'Calculate the exact number of units and revenue required to hit break-even with fixed and variable costs.',
    path: '/tools/break-even-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
