import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'AI Token Calculator & Cost Estimator',
    description: 'Convert words and code to estimated LLM tokens in real time and compare API costs across frontier providers.',
    path: '/ai-tools/token-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
