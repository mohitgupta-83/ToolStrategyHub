import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Freelancer Hour Planner',
    description: 'Plan your freelance workweek by mapping billable client capacity against unbillable overhead to maximize revenue.',
    path: '/tools/freelancer-hour-planner',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
