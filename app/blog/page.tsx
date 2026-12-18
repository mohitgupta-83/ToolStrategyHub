import { generatePageMetadata } from '@/lib/seo';
import { getSubstantiveArticles } from '@/lib/contentRegistry';
import { aiSeoPages } from '@/lib/aiSeoRegistry';
import Link from 'next/link';

export const metadata = generatePageMetadata({
    title: 'Strategy Guides, Playbooks & Deep Research | ToolStrategyHub',
    description: 'Curated guides covering startup validation, unit economics, B2B SaaS pricing, market sizing, and AI LLM developer tooling.',
    path: '/blog',
    keywords: ['strategy guides', 'startup guides', 'pricing tutorials', 'llm developer guides'],
});

const PILLAR_GUIDES = [
    { slug: 'startup-validation', title: 'The Ultimate Guide to Startup Validation', category: 'Idea Validation', description: 'Replace emotional validation with mathematical rigor.' },
    { slug: 'pricing-strategy', title: 'B2B SaaS & Freelancer Pricing Strategy Guide', category: 'Money & Pricing', description: 'The hard math behind profitable SaaS and agency pricing.' },
    { slug: 'creator-monetization', title: 'Creator Economy Monetization Strategies', category: 'Creators', description: 'Build a financially stable independent media machine.' },
    { slug: 'business-decision-making', title: 'Frameworks for Business Decision Making', category: 'Strategy', description: 'Force a rules-engine onto your strategic roadmap.' },
];

const CURATED_BUSINESS_GUIDES = [
    { slug: 'how-to-validate-startup-idea', title: 'How to Validate a Startup Idea', category: 'Idea Validation' },
    { slug: 'best-strategy-for-startup-validation', title: 'Best Strategy for Startup Validation', category: 'Idea Validation' },
    { slug: 'how-to-estimate-market-size', title: 'How to Estimate Market Size (TAM/SAM/SOM)', category: 'Research' },
    { slug: 'how-to-calculate-startup-runway', title: 'How to Calculate Startup Runway', category: 'Finance' },
    { slug: 'how-to-build-a-startup-financial-model', title: 'How to Build a Startup Financial Model', category: 'Finance' },
    { slug: 'common-startup-financial-mistakes', title: 'Common Startup Financial Mistakes', category: 'Finance' },
    { slug: 'startup-financial-metrics', title: 'Core Startup Financial Metrics', category: 'Finance' },
    { slug: 'how-to-price-a-saas-product', title: 'How to Price a SaaS Product', category: 'Pricing' },
    { slug: 'saas-pricing-mistakes', title: 'SaaS Pricing Mistakes to Avoid', category: 'Pricing' },
    { slug: 'ltv-cac-ratio-explained', title: 'LTV to CAC Ratio Explained', category: 'Pricing' },
    { slug: 'how-to-calculate-break-even-point', title: 'How to Calculate Break-Even Point', category: 'Pricing' },
    { slug: 'how-to-calculate-conversion-rate', title: 'How to Calculate Conversion Rate', category: 'Metrics' },
    { slug: 'how-to-calculate-customer-lifetime-value', title: 'How to Calculate Customer Lifetime Value', category: 'Metrics' },
    { slug: 'how-to-measure-marketing-roi', title: 'How to Measure Marketing ROI', category: 'Metrics' },
    { slug: 'freelance-pricing-for-beginners', title: 'Freelance Pricing Guide for Beginners', category: 'Pricing' },
    { slug: 'common-mistakes-in-freelance-pricing', title: 'Common Mistakes in Freelance Pricing', category: 'Pricing' },
    { slug: 'how-to-value-a-business', title: 'How to Value a Business Step by Step', category: 'Valuation' },
    { slug: 'startup-valuation-methods', title: 'Startup Valuation Methods Explained', category: 'Valuation' },
    { slug: 'how-investors-value-startups', title: 'How Investors Value Startups', category: 'Valuation' },
    { slug: 'business-valuation-multiples', title: 'Business Valuation Multiples Explained', category: 'Valuation' },
    { slug: 'tools-every-startup-founder-needs', title: 'Tools Every Startup Founder Needs', category: 'Toolkits' },
    { slug: 'tools-for-founders', title: 'Essential Tools for Founders', category: 'Toolkits' },
    { slug: 'best-tools-for-money-pricing', title: 'Best Money & Pricing Calculators (Ranked)', category: 'Category Roundup' },
    { slug: 'best-tools-for-research', title: 'Best Research & Market Analysis Tools (Ranked)', category: 'Category Roundup' },
    { slug: 'best-tools-for-idea-validation', title: 'Best Idea Validation Tools (Ranked)', category: 'Category Roundup' },
    { slug: 'best-tools-for-strategy', title: 'Best Business Strategy Tools (Ranked)', category: 'Category Roundup' },
    { slug: 'best-tools-for-operations', title: 'Best Operations & Productivity Tools (Ranked)', category: 'Category Roundup' },
    { slug: 'best-tools-for-creators', title: 'Best Creator Growth & Monetization Tools (Ranked)', category: 'Category Roundup' },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Strategy Guides, Playbooks & Deep Research | ToolStrategyHub',
    description: 'Curated strategy guides, unit economics playbooks, and LLM engineering references.',
    url: 'https://toolstrategyhub.com/blog',
};

export default function BlogIndexPage() {
    const aiGuides = Object.values(aiSeoPages).filter((p) => p.type === 'guide');
    const substantiveToolGuides = getSubstantiveArticles();

    return (
        <div className="container" style={{ padding: '6rem 2rem' }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <header className="stagger-1" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 5rem' }}>
                <div className="pill" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>Knowledge Hub</div>
                <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                    Strategy Guides &amp; Technical Playbooks
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    Research-backed guides covering startup validation, SaaS pricing, market sizing, unit economics, and AI LLM API infrastructure.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
                    <Link href="/tools" className="btn" style={{ padding: '0.75rem 2rem' }}>Browse All Tools</Link>
                    <Link href="/guides" style={{ padding: '0.75rem 2rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-full)', color: 'var(--text-primary)', textDecoration: 'none' }}>Guides Directory</Link>
                    <Link href="/compare" style={{ padding: '0.75rem 2rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-full)', color: 'var(--text-primary)', textDecoration: 'none' }}>Comparisons Matrix</Link>
                </div>
            </header>

            <section className="stagger-2" style={{ marginBottom: '5rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Authority Pillar Guides</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Core strategic frameworks paired directly with interactive decision calculators.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {PILLAR_GUIDES.map(guide => (
                        <Link href={`/guides/${guide.slug}`} key={guide.slug} className="card" style={{ display: 'flex', flexDirection: 'column', padding: '2rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                            <span className="pill" style={{ alignSelf: 'flex-start', marginBottom: '1rem', fontSize: '0.7rem' }}>{guide.category}</span>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)', lineHeight: 1.3 }}>{guide.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5, flexGrow: 1 }}>{guide.description}</p>
                            <div style={{ marginTop: '1.25rem', color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '0.875rem' }}>Read Guide →</div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="stagger-2" style={{ marginBottom: '5rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Business, SaaS &amp; Financial Modeling Playbooks</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Step-by-step formulas, validation protocols, and unit-economics breakdowns.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {CURATED_BUSINESS_GUIDES.map(guide => (
                        <Link href={`/guides/${guide.slug}`} key={guide.slug} style={{ display: 'flex', flexDirection: 'column', padding: '1.25rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', textDecoration: 'none' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.4rem' }}>{guide.category}</span>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4 }}>{guide.title}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="stagger-3" style={{ marginBottom: '5rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>AI, LLM Pricing &amp; Developer Engineering Guides</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Verified guides on free LLM APIs, token pricing, context windows, and agent operating costs.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {aiGuides.map(guide => (
                        <Link href={`/guides/${guide.slug}`} key={guide.slug} style={{ display: 'flex', flexDirection: 'column', padding: '1.25rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', textDecoration: 'none' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.4rem' }}>{guide.pill}</span>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4 }}>{guide.title}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="stagger-3" style={{ marginBottom: '5rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>In-Depth Tool Walkthroughs &amp; Case Studies</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Complete quantitative walkthroughs paired with each calculator.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {substantiveToolGuides.map(article => (
                        <Link href={`/tools/${article.toolSlug}/${article.slug}`} key={`${article.toolSlug}-${article.slug}`} style={{ display: 'flex', flexDirection: 'column', padding: '1.25rem', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', textDecoration: 'none' }}>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: '0.4rem' }}>{article.title}</span>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{article.description}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="stagger-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                {[
                    { href: '/startup-tools', label: 'Startup Tools Hub', desc: 'Idea validation, runway, and MVPs.' },
                    { href: '/pricing-tools', label: 'Pricing Tools Hub', desc: 'SaaS pricing, freelance rates, margins.' },
                    { href: '/creator-tools', label: 'Creator Tools Hub', desc: 'Audience growth, monetization, ROI.' },
                    { href: '/research-tools', label: 'Research Tools Hub', desc: 'Market sizing, pain points, TAM.' },
                ].map(({ href, label, desc }) => (
                    <Link href={href} key={href} style={{ display: 'block', padding: '2rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none' }}>
                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>{label} →</div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{desc}</div>
                    </Link>
                ))}
            </section>
        </div>
    );
}
