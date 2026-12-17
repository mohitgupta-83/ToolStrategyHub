import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'AI Model Explorer: Compare 85+ LLM APIs & Pricing',
    description: 'Browse, filter, and compare 85+ frontier and historical AI models across Dec 2026 token pricing, context windows, and free tiers.',
    path: '/ai-tools/ai-model-explorer',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
