import { Metadata } from 'next';
import Link from 'next/link';
import { aiSeoPages } from '@/lib/aiSeoRegistry';
import { getSubstantiveArticles } from '@/lib/contentRegistry';

export const metadata: Metadata = {
    title: 'Business Strategy & Startup Guides | ToolStrategyHub',
    description: 'Master the frameworks of success. Deep-dive pillar guides on startup validation, pricing strategy, creator growth, and financial modeling.',
    alternates: {
        canonical: 'https://toolstrategyhub.com/guides',
    }
};

const MAIN_PILLARS = [
    {
        title: 'Startup Tools Hub',
        slug: 'best-startup-tools',
        desc: 'The definitive collection of tools for validation, research, and early-stage strategy.',
        category: 'Startup'
    },
    {
        title: 'Business Calculators Hub',
        slug: 'business-calculators',
        desc: 'Master your unit economics with the most advanced business calculators available.',
        category: 'Finance'
    },
    {
        title: 'Pricing Strategy Hub',
        slug: 'pricing-strategy-tools',
        desc: 'Algorithmically optimize your SaaS, agency, or freelance pricing for maximum profit.',
        category: 'Pricing'
    },
    {
        title: 'Marketing Metrics Hub',
        slug: 'marketing-metrics-calculators',
        desc: 'Track and optimize every stage of your marketing funnel with data-driven models.',
        category: 'Marketing'
    },
    {
        title: 'Creator Economy Hub',
        slug: 'creator-growth-tools',
        desc: 'Strategic systems for creators looking to turn attention into a sustainable media empire.',
        category: 'Creators'
    },
    {
        title: 'Product Management Hub',
        slug: 'product-strategy-tools',
        desc: 'Frameworks for feature prioritization, product-market fit, and efficient roadmapping.',
        category: 'Product'
    },
    {
        title: 'Market Research Hub',
        slug: 'market-research-tools',
        desc: 'Quantify your market size, analyze competitors, and find underserved customer gaps.',
        category: 'Research'
    },
    {
        title: 'Business Planning Hub',
        slug: 'business-planning-tools',
        desc: 'Architect a sustainable business model and optimize your operational workflows.',
        category: 'Operations'
    },
    {
        title: 'Decision Making Hub',
        slug: 'decision-making-tools',
        desc: 'Eliminate bias and decide with certainty using weighted matrices and risk models.',
        category: 'Strategy'
    },
    {
        title: 'Startup Finance Hub',
        slug: 'startup-finance-tools',
        desc: 'Manage runway, burn rate, and valuation with institutional-grade financial modeling.',
        category: 'Finance'
    }
];

const TACTICAL_GUIDES = [
    { slug: 'how-to-validate-startup-idea', title: 'How to Validate a Startup Idea', category: 'Validation' },
    { slug: 'best-strategy-for-startup-validation', title: 'Best Strategy for Startup Validation', category: 'Validation' },
    { slug: 'how-to-estimate-market-size', title: 'How to Estimate Market Size (TAM, SAM, SOM)', category: 'Research' },
    { slug: 'how-to-calculate-startup-runway', title: 'How to Calculate Startup Runway', category: 'Finance' },
    { slug: 'how-to-build-a-startup-financial-model', title: 'How to Build a Startup Financial Model', category: 'Finance' },
    { slug: 'common-startup-financial-mistakes', title: 'Common Startup Financial Mistakes', category: 'Finance' },
    { slug: 'startup-financial-metrics', title: 'Startup Financial Metrics Guide', category: 'Finance' },
    { slug: 'how-to-price-a-saas-product', title: 'How to Price a SaaS Product', category: 'Pricing' },
    { slug: 'saas-pricing-mistakes', title: 'SaaS Pricing Mistakes to Avoid', category: 'Pricing' },
    { slug: 'ltv-cac-ratio-explained', title: 'LTV to CAC Ratio Explained', category: 'Pricing' },
    { slug: 'how-to-calculate-break-even-point', title: 'How to Calculate Break-Even Point', category: 'Pricing' },
    { slug: 'how-to-calculate-conversion-rate', title: 'How to Calculate Conversion Rate', category: 'Metrics' },
    { slug: 'how-to-calculate-customer-lifetime-value', title: 'How to Calculate Customer Lifetime Value', category: 'Metrics' },
    { slug: 'how-to-measure-marketing-roi', title: 'How to Measure Marketing ROI', category: 'Metrics' },
    { slug: 'freelance-pricing-for-beginners', title: 'Freelance Pricing for Beginners', category: 'Pricing' },
    { slug: 'common-mistakes-in-freelance-pricing', title: 'Common Mistakes in Freelance Pricing', category: 'Pricing' },
    { slug: 'how-to-value-a-business', title: 'How to Value a Business', category: 'Valuation' },
    { slug: 'startup-valuation-methods', title: 'Startup Valuation Methods', category: 'Valuation' },
    { slug: 'how-investors-value-startups', title: 'How Investors Value Startups', category: 'Valuation' },
    { slug: 'business-valuation-multiples', title: 'Business Valuation Multiples', category: 'Valuation' },
    { slug: 'tools-every-startup-founder-needs', title: 'Tools Every Startup Founder Needs', category: 'Toolkits' },
    { slug: 'tools-for-founders', title: 'Essential Tools for Founders', category: 'Toolkits' },
    { slug: 'startup-validation', title: 'The Ultimate Guide to Startup Validation', category: 'Pillar' },
    { slug: 'pricing-strategy', title: 'B2B SaaS & Freelancer Pricing Strategy Guide', category: 'Pillar' },
    { slug: 'creator-monetization', title: 'Creator Economy Monetization Strategies', category: 'Pillar' },
    { slug: 'business-decision-making', title: 'Frameworks for Business Decision Making', category: 'Pillar' },
    { slug: 'best-tools-for-money-pricing', title: 'Best Money & Pricing Calculators (Ranked)', category: 'Roundup' },
    { slug: 'best-tools-for-research', title: 'Best Research & Analysis Tools (Ranked)', category: 'Roundup' },
    { slug: 'best-tools-for-idea-validation', title: 'Best Idea Validation Tools (Ranked)', category: 'Roundup' },
    { slug: 'best-tools-for-strategy', title: 'Best Business Strategy Tools (Ranked)', category: 'Roundup' },
    { slug: 'best-tools-for-operations', title: 'Best Operations Tools (Ranked)', category: 'Roundup' },
    { slug: 'best-tools-for-creators', title: 'Best Creator Tools (Ranked)', category: 'Roundup' },
];

export default function GuidesIndex() {
    const aiGuides = Object.values(aiSeoPages).filter((p) => p.type === 'guide');
    const aiResources = Object.values(aiSeoPages).filter((p) => p.type === 'resource');
    const substantiveToolGuides = getSubstantiveArticles();

    return (
        <div className="container" style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <header style={{ textAlign: 'center', marginBottom: '6rem' }}>
                <div className="pill" style={{ marginBottom: '1.5rem', backgroundColor: 'var(--accent-muted)', color: 'var(--accent-primary)', borderColor: 'var(--accent-primary)', fontWeight: 'bold' }}>
                    Topical Authority Center
                </div>
                <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '1.5rem', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
                    Strategic Guides for Modern Builders
                </h1>
                <p style={{ fontSize: 'clamp(1.125rem, 2vw, 1.4rem)', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto' }}>
                    Playbooks, financial formulas, and AI infrastructure guides built to pair directly with our interactive calculators.
                </p>
            </header>

            <section style={{ marginBottom: '5rem' }}>
                <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '2rem' }}>Core Category Playbooks</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {MAIN_PILLARS.map((pillar, i) => (
                        <Link href={`/guides/${pillar.slug}`} key={i} className="card hover-lift" style={{ 
                            padding: '2.5rem', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            height: '100%',
                            textDecoration: 'none',
                            color: 'inherit',
                            backgroundColor: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-lg)'
                        }}>
                            <span className="pill" style={{ 
                                alignSelf: 'flex-start', 
                                marginBottom: '1.5rem',
                                color: 'var(--accent-primary)',
                                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                                border: '1px solid var(--accent-primary)',
                                padding: '0.25rem 0.75rem',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                textTransform: 'uppercase'
                            }}>
                                {pillar.category}
                            </span>
                            <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{pillar.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, flexGrow: 1 }}>
                                {pillar.desc}
                            </p>
                            <div style={{ marginTop: '2.5rem', color: 'var(--accent-primary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                Read Full Guide <span>&rarr;</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section style={{ marginBottom: '5rem' }}>
                <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Validation, Pricing &amp; Financial Modeling Guides</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {TACTICAL_GUIDES.map((g) => (
                        <Link href={`/guides/${g.slug}`} key={g.slug} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{g.category}</span>
                            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{g.title}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section style={{ marginBottom: '5rem' }}>
                <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>AI, LLM Pricing &amp; API Reference Guides</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {aiGuides.map((g) => (
                        <Link href={`/guides/${g.slug}`} key={g.slug} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{g.pill}</span>
                            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{g.title}</span>
                        </Link>
                    ))}
                    {aiResources.map((r) => (
                        <Link href={`/resources/${r.slug}`} key={r.slug} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{r.pill}</span>
                            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{r.title}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section style={{ marginBottom: '5rem' }}>
                <h2 style={{ fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Calculator Deep-Dive Tutorials</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {substantiveToolGuides.map((a) => (
                        <Link href={`/tools/${a.toolSlug}/${a.slug}`} key={`${a.toolSlug}-${a.slug}`} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{a.title}</span>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{a.description}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section style={{ padding: '5rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-xl)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                <h2 style={{ fontSize: '2.5rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Explore Calculators &amp; Comparisons</h2>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
                    Browse all 75+ interactive calculators or compare models, pricing frameworks, and market sizing methods.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link href="/tools" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                        Browse Tool Library
                    </Link>
                    <Link href="/compare" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-full)', color: 'var(--text-primary)', textDecoration: 'none' }}>
                        View Comparisons
                    </Link>
                </div>
            </section>
        </div>
    );
}
