import Link from 'next/link';
import { Metadata } from 'next';
import FreeLlmDirectoryClient from '@/components/FreeLlmDirectoryClient';
import { FREE_LLM_PROVIDERS } from '@/lib/freeLlmProvidersData';

export const metadata: Metadata = {
    title: 'Free LLM APIs Directory (Dec 2026): Verified Limits, Filters & Keys',
    description: 'Filterable directory of verified free LLM APIs in December 2026. Compare permanent free tiers vs evaluation quotas, RPM/RPD caps, OpenAI compatibility, and commercial terms.',
    alternates: {
        canonical: 'https://toolstrategyhub.com/guides/best-free-llm-apis',
    },
};

const decisionFramework = [
    { need: 'OpenAI SDK compatibility (drop-in replacement)', pick: 'Groq Cloud, OpenRouter, or Cloudflare Workers AI' },
    { need: 'Longest verified free context window (1M tokens)', pick: 'Google AI Studio (Gemini 3.8 Flash / Flash-Lite)' },
    { need: 'Fastest generation speed (no credit card)', pick: 'Groq Cloud or Cerebras Inference (8K ctx cap)' },
    { need: 'Access to dozens of models behind one key', pick: 'OpenRouter (:free — 50 RPD free, 1,000 RPD w/ $10 credit)' },
    { need: 'Privacy — prompts not used for model training', pick: 'Groq Cloud, Cloudflare Workers AI, or Mistral' },
    { need: 'Commercial SaaS prototyping (low traffic)', pick: 'Google AI Studio, Groq Cloud, Cloudflare Workers AI, or OpenRouter' },
    { need: 'Multimodal inputs (images, audio, video)', pick: 'Google AI Studio' },
    { need: 'European data residency & prototyping ZDR', pick: 'Mistral La Plateforme (Free Mode)' },
];

const rateLimitTerms = [
    {
        term: 'RPM',
        full: 'Requests Per Minute',
        explanation: 'How many API calls you can execute per minute before receiving an HTTP 429 error. Always implement exponential backoff retry logic.',
    },
    {
        term: 'TPM',
        full: 'Tokens Per Minute',
        explanation: 'Total tokens (input + output combined) processed per minute. For agents sending long context, TPM (e.g., Groq free 8K TPM) is often tighter than RPM.',
    },
    {
        term: 'RPD',
        full: 'Requests Per Day',
        explanation: 'Hard daily request cap resetting on UTC or Pacific schedules (e.g., OpenRouter 50 RPD at $0 spent, Google AI Studio ~1,500 RPD on Flash).',
    },
    {
        term: 'Context / TPD',
        full: 'Context Window & Tokens Per Day',
        explanation: 'Max tokens per call (e.g., 1M on Google AI Studio vs 8,192 capped on Cerebras free tier) and daily compute caps (e.g., Cloudflare 10,000 Neurons/day).',
    },
];

const faqs = [
    {
        q: 'Which free LLM APIs are permanently free without a credit card?',
        a: 'Google AI Studio (~1,500 RPD on Gemini Flash), Groq Cloud (1,000 RPD on chat models), Cloudflare Workers AI (10,000 Neurons/day), OpenRouter (:free models, 50 RPD at $0 spent), and Cerebras Inference (1M TPD, 8K context cap) all provide ongoing access without requiring a credit card.',
    },
    {
        q: 'What is the difference between a permanent free tier and non-commercial evaluation programs?',
        a: 'Permanent free tiers (like Google AI Studio, Groq Cloud, and Cloudflare Workers Free) offer ongoing daily quotas suitable for prototyping and lightweight use under their Terms of Service. Evaluation programs (like NVIDIA NIM developer endpoints or Cohere Trial keys) strictly prohibit commercial or production deployment regardless of call volume.',
    },
    {
        q: 'Why does OpenRouter say 50 RPD vs 1,000 RPD?',
        a: 'Per OpenRouter official rate-limit documentation, accounts with $0 lifetime spend are capped at 20 RPM and 50 requests/day on `:free` endpoints. Once you purchase at least $10 in lifetime credits, OpenRouter permanently unlocks 1,000 free requests/day.',
    },
    {
        q: 'Can I use a free LLM API for production traffic?',
        a: 'Free tiers carry zero uptime SLAs, strict RPM/TPM throttling, and on some platforms (like Google AI Studio free tier) allow prompt logging for model improvement. For production SLAs and privacy, switch to pay-as-you-go billing or low-cost tiers like Gemini 3.8 Flash, DeepSeek V4.1 Flash, or GPT-6 Luna.',
    },
    {
        q: 'What happened to GitHub Models and Hugging Face free serverless LLM inference?',
        a: 'GitHub officially retired the standalone GitHub Models playground, catalog, and inference API in favor of Azure AI Foundry. Similarly, Hugging Face moved heavy serverless LLM inference behind paid partner credits (or PRO $9/mo), leaving Hub downloads and time-capped ZeroGPU Spaces free.',
    },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Article',
            headline: 'Free LLM APIs Directory (Dec 2026): Verified Limits, Filters & Keys',
            description: 'Filterable directory of verified free LLM APIs in December 2026. Compare permanent free tiers vs evaluation quotas, RPM/RPD caps, OpenAI compatibility, and commercial terms.',
            author: { '@type': 'Organization', name: 'ToolStrategyHub' },
            dateModified: '2026-12-10',
            mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://toolstrategyhub.com/guides/best-free-llm-apis' },
        },
        {
            '@type': 'FAQPage',
            mainEntity: faqs.map(f => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://toolstrategyhub.com/' },
                { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://toolstrategyhub.com/blog' },
                { '@type': 'ListItem', position: 3, name: 'Best Free LLM APIs', item: 'https://toolstrategyhub.com/guides/best-free-llm-apis' },
            ],
        },
    ],
};

export default function BestFreeLLMAPIsPage() {
    const permanentCount = FREE_LLM_PROVIDERS.filter(p => p.tierType === 'permanent-free').length;
    const evalCount = FREE_LLM_PROVIDERS.filter(p => p.tierType === 'evaluation-noncommercial').length;

    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '1080px', margin: '0 auto' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            {/* Breadcrumb */}
            <nav style={{ marginBottom: '2rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <Link href="/" style={{ color: 'var(--accent-primary)' }}>Home</Link>
                <span style={{ margin: '0 0.5rem' }}>/</span>
                <Link href="/blog" style={{ color: 'var(--accent-primary)' }}>Guides</Link>
                <span style={{ margin: '0 0.5rem' }}>/</span>
                <span style={{ color: 'var(--text-primary)' }}>Free LLM APIs Directory</span>
            </nav>

            {/* Header */}
            <header className="stagger-1" style={{ marginBottom: '3.5rem', maxWidth: '880px' }}>
                <div className="pill" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
                    Verified Free LLM API Directory
                </div>
                <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', marginBottom: '1.5rem', lineHeight: 1.1, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
                    Best Free LLM APIs for Developers (December 2026)
                </h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '780px' }}>
                    Building AI prototypes without upfront spend is straightforward — if you separate <strong style={{ color: 'var(--text-primary)' }}>permanent free tiers</strong> from non-commercial evaluation sandboxes and expiring trial credits. Filter all {FREE_LLM_PROVIDERS.length} verified active providers below by rate limits, credit-card rules, OpenAI SDK compatibility, and commercial terms.
                </p>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    <span>Verified: <strong style={{ color: 'var(--accent-primary)' }}>December 10, 2026</strong></span>
                    <span style={{ color: 'var(--border-color)' }}>·</span>
                    <span>{FREE_LLM_PROVIDERS.length} active providers ({permanentCount} permanent free, {evalCount} evaluation/non-commercial)</span>
                    <span style={{ color: 'var(--border-color)' }}>·</span>
                    <span>Direct official rate-limit links</span>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 260px', gap: '3.5rem', alignItems: 'start' }}>
                <article style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>

                    {/* ── Section 1: Genuine free vs evaluation vs trial credits ── */}
                    <section>
                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                            How We Classify &ldquo;Free&rdquo; LLM APIs
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                            Not every zero-cost endpoint works the same way. This directory strictly separates providers into three transparent buckets instead of treating trial credits as permanent free access:
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '1.35rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', borderTop: '3px solid var(--accent-primary)' }}>
                                <div style={{ fontWeight: 'bold', color: 'var(--accent-primary)', marginBottom: '0.5rem', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>✓ Permanent Free Tier</div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                                    No credit card or expiry date. Daily/minute quotas reset automatically (Google AI Studio, Groq Cloud, Cloudflare Workers AI, OpenRouter, Cerebras).
                                </p>
                            </div>
                            <div style={{ padding: '1.35rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', borderTop: '3px solid #f59e0b' }}>
                                <div style={{ fontWeight: 'bold', color: '#f59e0b', marginBottom: '0.5rem', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>⚡ Non-Commercial Evaluation</div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                                    Free developer keys intended strictly for testing/non-commercial R&amp;D, or rate-limited Free Modes that return HTTP 402 past limits (NVIDIA NIM, Mistral Free Mode, Cohere Trial).
                                </p>
                            </div>
                            <div style={{ padding: '1.35rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', borderTop: '3px solid var(--text-secondary)' }}>
                                <div style={{ fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>⚠ Expiring Credits / Retired</div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                                    One-time signup credits (expire in 30–90 days), credit-gated partner routing (Hugging Face), or retired endpoints (GitHub Models) are excluded from active recommendations.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* ── Interactive Filterable Directory + Table + Deep Dives ── */}
                    <FreeLlmDirectoryClient />

                    {/* ── Section 4: Decision Framework ── */}
                    <section>
                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
                            How to Choose: Developer Decision Matrix
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '1.05rem' }}>
                            Pick the right endpoint based on your exact engineering constraint:
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {decisionFramework.map((row, i) => (
                                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'center', padding: '1rem 1.25rem', backgroundColor: i % 2 === 0 ? 'var(--bg-secondary)' : 'transparent', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                                    <div>
                                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem' }}>If you need</span>
                                        <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>{row.need}</span>
                                    </div>
                                    <div style={{ textAlign: 'right', minWidth: '140px' }}>
                                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.2rem' }}>Use</span>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', fontWeight: '600' }}>{row.pick}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: '1.5rem', padding: '1.25rem 1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', borderLeft: '4px solid var(--accent-primary)' }}>
                            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                                Ready for production SLAs and zero rate-limit headaches? See our{' '}
                                <Link href="/guides/cheapest-llm-api" style={{ color: 'var(--accent-primary)' }}>Cheapest LLM API guide (Dec 2026)</Link>{' '}
                                for verified pay-as-you-go endpoints starting under $0.10–$0.30 per million tokens.
                            </p>
                        </div>
                    </section>

                    {/* ── Section 5: Rate Limits Explained ── */}
                    <section>
                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
                            Rate Limit Terminology Explained
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '1.05rem' }}>
                            Understanding these four quota dimensions keeps your prototyping scripts from hitting sudden 429 or 402 rejections.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                            {rateLimitTerms.map(t => (
                                <div key={t.term} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <code style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--accent-primary)', backgroundColor: 'var(--accent-muted)', padding: '0.1em 0.4em', borderRadius: '4px' }}>{t.term}</code>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.full}</span>
                                    </div>
                                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{t.explanation}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ── FAQ ── */}
                    <section style={{ paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                        <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                            Frequently Asked Questions
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {faqs.map((faq, i) => (
                                <details key={i} style={{ padding: '1.25rem 1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                    <summary style={{ fontWeight: '600', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1rem', lineHeight: 1.5 }}>
                                        {faq.q}
                                    </summary>
                                    <p style={{ marginTop: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: 0 }}>
                                        {faq.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </section>

                    {/* ── Related pages ── */}
                    <section style={{ paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
                        <h2 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Continue reading</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {[
                                { href: '/guides/free-llm-api-rate-limits', label: 'Free LLM API Rate Limits Compared', desc: 'Granular RPM, TPM, RPD, and HTTP 429 retry headers across free endpoints' },
                                { href: '/guides/cheapest-llm-api', label: 'Cheapest LLM API (Dec 2026)', desc: 'Verified per-token pricing, peak/off-peak discounts, and caching math' },
                                { href: '/guides/how-llm-pricing-works', label: 'How LLM Pricing Works', desc: 'Understand input tokens, output tokens, caching, and billing math' },
                                { href: '/ai-tools/llm-apis', label: 'LLM Provider Directory', desc: 'Browse all providers — free, freemium, and paid — in one place' },
                            ].map(l => (
                                <Link key={l.href} href={l.href} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', textDecoration: 'none', gap: '1rem' }}>
                                    <div>
                                        <div style={{ fontWeight: '600', color: 'var(--accent-primary)', marginBottom: '0.2rem' }}>{l.label}</div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{l.desc}</div>
                                    </div>
                                    <span style={{ color: 'var(--text-secondary)', flexShrink: 0 }}>→</span>
                                </Link>
                            ))}
                        </div>
                    </section>

                </article>

                {/* ── Sidebar ── */}
                <aside style={{ position: 'sticky', top: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Quick pick */}
                    <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent-primary)' }}>
                        <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent-primary)', marginBottom: '1rem' }}>Quick Pick (Dec 2026)</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                            Need 1M context &amp; multimodal? Start with <strong style={{ color: 'var(--text-primary)' }}>Google AI Studio</strong> (~1,500 RPD free). Need OpenAI SDK speed? Start with <strong style={{ color: 'var(--text-primary)' }}>Groq Cloud</strong> (1,000 RPD free).
                        </p>
                        <a href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer" className="btn" style={{ display: 'block', textAlign: 'center', padding: '0.6rem 1rem', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                            Google AI Studio ↗
                        </a>
                        <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ display: 'block', textAlign: 'center', padding: '0.6rem 1rem', fontSize: '0.875rem' }}>
                            Groq Console ↗
                        </a>
                    </div>

                    {/* AI Model Explorer CTA */}
                    <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <div className="pill" style={{ fontSize: '0.65rem', marginBottom: '0.5rem', display: 'inline-block' }}>Interactive Directory</div>
                        <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>AI Model Explorer</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                            Filter 85+ frontier &amp; historical AI models by input/output pricing, context window, and release tier.
                        </p>
                        <Link href="/ai-tools/ai-model-explorer" className="btn" style={{ display: 'block', textAlign: 'center', padding: '0.6rem 1rem', fontSize: '0.875rem' }}>
                            Launch Model Explorer ↗
                        </Link>
                    </div>

                    {/* LLM Cost Calculator CTA */}
                    <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <h4 style={{ fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Planning to scale?</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                            Use our LLM Cost Calculator to simulate monthly paid API spend once you outgrow free limits.
                        </p>
                        <Link href="/ai-tools/llm-cost-calculator" className="btn btn-secondary" style={{ display: 'block', textAlign: 'center', padding: '0.6rem 1rem', fontSize: '0.875rem' }}>
                            Launch LLM Cost Calculator
                        </Link>
                    </div>

                    {/* Related guides */}
                    <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-primary)', marginBottom: '1rem' }}>Related Guides &amp; Comparisons</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            <li><Link href="/guides/free-llm-api-rate-limits" style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', textDecoration: 'underline' }}>Free LLM API Rate Limits</Link></li>
                            <li><Link href="/guides/cheapest-llm-api" style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', textDecoration: 'underline' }}>Cheapest LLM API (Dec 2026)</Link></li>
                            <li><Link href="/compare/gpt-vs-claude-token-costs" style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', textDecoration: 'underline' }}>GPT vs Claude Token Costs</Link></li>
                            <li><Link href="/compare/gemini-vs-gpt-context-limits" style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', textDecoration: 'underline' }}>Gemini vs GPT Context Limits</Link></li>
                            <li><Link href="/compare/gpt-vs-claude-full-comparison" style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', textDecoration: 'underline' }}>GPT vs Claude Full Comparison</Link></li>
                            <li><Link href="/guides/how-to-calculate-llm-api-token-costs" style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', textDecoration: 'underline' }}>How to Calculate LLM API Costs</Link></li>
                            <li><Link href="/guides/how-llm-pricing-works" style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', textDecoration: 'underline' }}>How LLM pricing works</Link></li>
                            <li><Link href="/ai-tools/llm-apis" style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', textDecoration: 'underline' }}>LLM provider directory</Link></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
}
