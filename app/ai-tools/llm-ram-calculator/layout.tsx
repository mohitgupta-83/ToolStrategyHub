import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'Local LLM RAM & VRAM Calculator',
    description: 'Calculate GPU VRAM, system RAM, and bandwidth requirements to self-host open-weight LLMs across FP16, Q8, and Q4 quantization.',
    path: '/ai-tools/llm-ram-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
