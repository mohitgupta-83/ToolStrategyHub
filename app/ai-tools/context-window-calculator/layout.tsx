import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'LLM Context Window Calculator',
    description: 'Calculate context window token footprint across system prompts, RAG chunks, history, and outputs to prevent truncation.',
    path: '/ai-tools/context-window-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
