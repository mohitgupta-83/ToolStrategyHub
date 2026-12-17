import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'AI Agent Cost Calculator',
    description: 'Estimate scaling costs for autonomous AI agents including multi-step LLM token amplification, hosting servers, and vector DBs.',
    path: '/ai-tools/ai-agent-cost-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
