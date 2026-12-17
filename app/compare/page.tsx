import Link from 'next/link';
import { generatePageMetadata } from '@/lib/seo';
import { aiSeoPages } from '@/lib/aiSeoRegistry';

export const metadata = generatePageMetadata({
    title: 'AI & Business Strategy Comparisons',
    description: 'Side-by-side comparisons of LLM APIs, context windows, AI hardware, market sizing methods, and SaaS pricing frameworks.',
    path: '/compare',
    keywords: ['llm api comparisons', 'gpt vs claude', 'market sizing methods', 'saas pricing comparisons'],
});

const BUSINESS_COMPARES = [
    { slug: 'market-sizing-top-down-vs-bottom-up', title: 'Top-Down vs Bottom-Up Market Sizing', desc: 'Formulas, TAM/SAM/SOM calculator, and SaaS startup examples.' },
    { slug: 'bottom-up-market-sizing-example', title: 'Bottom-Up Market Sizing Example for SaaS', desc: 'Step-by-step customer unit count and ACV modeling walkthrough.' },
    { slug: 'how-to-calculate-tam-sam-som', title: 'How to Calculate TAM, SAM & SOM', desc: 'Formulas, methodology pitfalls, and investor pitch guidelines.' },
    { slug: 'market-sizing-formula-explained', title: 'Market Sizing Formulas Explained', desc: 'Exact unit economics equations for SaaS, marketplaces, and B2C.' },
    { slug: 'fixed-pricing-vs-usage-pricing', title: 'Fixed Pricing vs Usage-Based Pricing', desc: 'Gross margin stability vs net dollar retention mechanics for B2B SaaS.' },
    { slug: 'saas-pricing-vs-freemium', title: 'SaaS Free Trial vs Freemium Strategy', desc: 'Support overhead, conversion benchmarks, and CAC payback analysis.' },
    { slug: 'saas-pricing-vs-one-time-pricing', title: 'SaaS Recurring vs One-Time Pricing', desc: 'Lifetime value compounding and cash flow trade-offs.' },
    { slug: 'ltv-vs-cac', title: 'LTV vs CAC Unit Economics Guide', desc: 'Benchmark ratios, payback windows, and churn sensitivity.' },
    { slug: 'startup-burn-rate-vs-runway', title: 'Startup Burn Rate vs Cash Runway', desc: 'Gross burn, net burn, and default-alive runway calculations.' },
    { slug: 'startup-runway-calculator-vs-spreadsheet', title: 'Startup Runway Calculator vs Spreadsheets', desc: 'Scenario modeling speed vs manual financial models.' },
];

export default function CompareIndexPage() {
    const aiCompares = Object.values(aiSeoPages).filter((p) => p.type === 'compare');

    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
            <nav style={{ marginBottom: '2rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <Link href="/" style={{ color: 'var(--accent-primary)' }}>Home</Link>
                <span style={{ margin: '0 0.5rem' }}>/</span>
                <span style={{ color: 'var(--text-primary)' }}>Comparisons</span>
            </nav>

            <header style={{ marginBottom: '4rem', maxWidth: '820px' }}>
                <div className="pill" style={{ marginBottom: '1.25rem', display: 'inline-block' }}>Comparison Matrix</div>
                <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
                    AI Models &amp; Business Framework Comparisons
                </h1>
                <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    Detailed side-by-side audits covering frontier LLM token costs, context limits, local GPU vs. API TCO, market sizing methodologies, and B2B pricing models.
                </p>
            </header>

            <section style={{ marginBottom: '4.5rem' }}>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>AI Model &amp; Infrastructure Comparisons</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {aiCompares.map((c) => (
                        <Link
                            key={c.slug}
                            href={`/compare/${c.slug}`}
                            className="card"
                            style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none' }}
                        >
                            <span className="pill" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem', fontSize: '0.7rem' }}>{c.pill}</span>
                            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.6rem', lineHeight: 1.35 }}>{c.title}</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, flexGrow: 1, marginBottom: '1rem' }}>{c.metaDescription}</p>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-primary)' }}>Read Comparison →</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Startup, Market Sizing &amp; Pricing Comparisons</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {BUSINESS_COMPARES.map((c) => (
                        <Link
                            key={c.slug}
                            href={`/compare/${c.slug}`}
                            className="card"
                            style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none' }}
                        >
                            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.6rem', lineHeight: 1.35 }}>{c.title}</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, flexGrow: 1, marginBottom: '1rem' }}>{c.desc}</p>
                            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-primary)' }}>Read Comparison →</span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
