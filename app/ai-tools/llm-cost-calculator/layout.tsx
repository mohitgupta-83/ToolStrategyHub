import { generatePageMetadata } from '@/lib/seo';
import React from 'react';

export const metadata = generatePageMetadata({
    title: 'LLM API Cost Calculator',
    description: 'Estimate monthly and yearly LLM API costs across OpenAI, Anthropic, Google Gemini, DeepSeek Peak/Off-Peak, and Meta Llama 4.',
    path: '/ai-tools/llm-cost-calculator',
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
