import type { ReactNode } from "react";
import Link from "next/link";
import { getArticlesForTool, isSubstantiveArticle } from "@/lib/contentRegistry";
import { toolsRegistry } from "@/lib/toolsRegistry";

const CATEGORY_RELATED_GUIDES: Record<string, Array<{ href: string; title: string }>> = {
    "Money & Pricing": [
        { href: "/guides/pricing-strategy", title: "B2B SaaS & Freelancer Pricing Strategy Guide" },
        { href: "/guides/how-to-price-a-saas-product", title: "How to Price a SaaS Product: Tiers & Unit Economics" },
        { href: "/guides/how-to-calculate-break-even-point", title: "How to Calculate Break-Even Point" },
        { href: "/compare/ltv-vs-cac", title: "LTV vs CAC Unit Economics Guide" },
    ],
    "Idea Validation": [
        { href: "/guides/startup-validation", title: "The Ultimate Guide to Startup Validation" },
        { href: "/guides/how-to-validate-startup-idea", title: "How to Validate a Startup Idea Before Building" },
        { href: "/guides/best-strategy-for-startup-validation", title: "Best Strategy for Startup Validation" },
        { href: "/compare/market-sizing-top-down-vs-bottom-up", title: "Top-Down vs Bottom-Up Market Sizing" },
    ],
    "Research": [
        { href: "/guides/market-research-tools", title: "Market Research Tools & Frameworks" },
        { href: "/guides/how-to-estimate-market-size", title: "How to Estimate Market Size (TAM, SAM, SOM)" },
        { href: "/compare/bottom-up-market-sizing-example", title: "Bottom-Up Market Sizing Example for SaaS" },
        { href: "/compare/how-to-calculate-tam-sam-som", title: "How to Calculate TAM, SAM & SOM" },
    ],
    "Operations": [
        { href: "/guides/business-planning-tools", title: "Business Planning Tools & Frameworks" },
        { href: "/guides/how-to-build-a-startup-financial-model", title: "How to Build a Startup Financial Model" },
        { href: "/guides/tools-every-startup-founder-needs", title: "Tools Every Startup Founder Needs" },
        { href: "/compare/startup-burn-rate-vs-runway", title: "Startup Burn Rate vs Cash Runway" },
    ],
    "Creators": [
        { href: "/guides/creator-monetization", title: "Creator Economy Monetization Strategies" },
        { href: "/guides/creator-growth-tools", title: "Creator Growth Tools & Calculators" },
        { href: "/guides/common-mistakes-in-freelance-pricing", title: "Common Mistakes in Freelance Pricing" },
        { href: "/compare/saas-pricing-vs-freemium", title: "SaaS Free Trial vs Freemium Strategy" },
    ],
    "Strategy": [
        { href: "/guides/business-decision-making", title: "Frameworks for Business Decision Making" },
        { href: "/guides/decision-making-tools", title: "Strategic Decision-Making Tools & Matrices" },
        { href: "/guides/product-strategy-tools", title: "Product Strategy & Prioritization Tools" },
        { href: "/compare/fixed-pricing-vs-usage-pricing", title: "Fixed Pricing vs Usage-Based Pricing" },
    ],
};

interface FAQ {
    question: string;
    answer: string;
}

interface ToolLayoutProps {
    title: string;
    description: string;
    slug?: string;
    faqs: FAQ[];
    seoContent?: ReactNode;
    children: ReactNode;
}

export default function ToolLayout({
    title,
    description,
    slug,
    faqs,
    seoContent,
    children,
}: ToolLayoutProps) {
    const relatedArticles = slug ? getArticlesForTool(slug).filter(isSubstantiveArticle) : [];
    const currentTool = slug ? toolsRegistry.find(t => t.slug === slug) : undefined;
    const currentCategory = currentTool?.category;
    const sameCategoryTools = currentCategory
        ? toolsRegistry.filter(t => t.category === currentCategory && t.slug !== slug)
        : [];
    const relatedTools = (sameCategoryTools.length >= 3
        ? sameCategoryTools
        : toolsRegistry.filter(t => t.slug !== slug)
    ).slice(0, 4);
    const catGuides = (currentCategory && CATEGORY_RELATED_GUIDES[currentCategory])
        || CATEGORY_RELATED_GUIDES["Strategy"];
    // Generate structured data for FAQ
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };

    // Phase 6: Reading Progress Bar & Engagement
    // We'll add a simple client-side progress bar and sticky button

    const embedCode = `<iframe src="https://toolstrategyhub.com/tools/${slug}" width="100%" height="800px" frameborder="0" style="border:1px solid #eee; border-radius:8px;"></iframe>`;

    return (
        <article className="container stagger-1" style={{ position: 'relative' }}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <header style={{ marginBottom: "3rem", maxWidth: "800px" }}>
                {currentTool && currentTool.category && (() => {
                    const catSlug = currentTool.category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                    return (
                        <nav style={{ marginBottom: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            <Link href="/categories" style={{ color: 'var(--text-secondary)' }}>Categories</Link>
                            <span style={{ margin: '0 0.5rem' }}>/</span>
                            <Link href={`/categories/${catSlug}`} style={{ color: 'var(--accent-primary)', textDecoration: 'none' }}>{currentTool.category}</Link>
                        </nav>
                    );
                })()}
                <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>{title}</h1>
                <p style={{ fontSize: "1.25rem", color: "var(--text-secondary)" }}>
                    {description}
                </p>
            </header>

            <section style={{ marginBottom: "5rem" }}>
                {children}
            </section>

            {faqs.length > 0 && (
                <section
                    style={{
                        marginBottom: "5rem",
                        padding: "3rem",
                        backgroundColor: "var(--bg-secondary)",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid var(--border-color)",
                    }}
                >
                    <h2 style={{ fontSize: "2rem", marginBottom: "2rem" }}>
                        Frequently Asked Questions
                    </h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                        {faqs.map((faq, index) => (
                            <details key={index} className="faq-accordion">
                                <summary>{faq.question}</summary>
                                <p>{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>
            )}

            {seoContent && (
                <section className="seo-content" style={{ maxWidth: "800px", margin: "0 auto 4rem auto" }}>
                    {seoContent}
                </section>
            )}

            {slug && (
                <section style={{
                    marginTop: "6rem",
                    paddingTop: "4rem",
                    borderTop: "1px solid var(--border-color)",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "4rem"
                }}>
                    {relatedArticles.length > 0 && (
                        <div>
                            <h3 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-primary)", textTransform: "uppercase", letterSpacing: "1px" }}>
                                Deep Research Guides
                            </h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                {relatedArticles.map((article, idx) => (
                                    <Link
                                        key={idx}
                                        href={`/tools/${slug}/${article.slug}`}
                                        style={{
                                            padding: "1rem",
                                            backgroundColor: "var(--bg-secondary)",
                                            borderRadius: "8px",
                                            border: "1px solid transparent",
                                            transition: "border-color 0.2s"
                                        }}
                                        className="hover:border-accent"
                                    >
                                        <div style={{ fontWeight: "bold", marginBottom: "0.25rem" }}>{article.title}</div>
                                        <div style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>{article.description}</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <h3 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px" }}>
                            {currentCategory ? `More ${currentCategory} Tools` : "Other Tool Interfaces"}
                        </h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            {relatedTools.map((t, idx) => (
                                <Link
                                    key={idx}
                                    href={`/tools/${t.slug}`}
                                    style={{
                                        padding: "1rem",
                                        borderTop: idx > 0 ? "1px dashed var(--border-color)" : "none",
                                        display: "block"
                                    }}
                                >
                                    <div style={{ fontFamily: "var(--font-mono)", color: "var(--accent-primary)" }}>{t.name}</div>
                                    <div style={{ fontSize: "0.875rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>{t.description}</div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {slug && (
                <section style={{
                    marginTop: "6rem",
                    paddingTop: "4rem",
                    borderTop: "1px solid var(--border-color)",
                }}>
                    <h2 style={{ fontSize: "2rem", marginBottom: "2rem", color: "var(--text-primary)", textAlign: "center" }}>Related Guides &amp; Playbooks</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
                        {catGuides.map((g) => (
                            <Link key={g.href} href={g.href} style={{ padding: "1.5rem", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-color)", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                <div style={{ fontWeight: "bold", color: "var(--text-primary)", lineHeight: 1.4 }}>{g.title}</div>
                                <div style={{ fontSize: "0.875rem", color: "var(--accent-primary)", marginTop: "auto", paddingTop: "0.5rem" }}>Read Guide →</div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Mobile Sticky CTA */}
            <div className="mobile-sticky-cta">
                <Link href="/tools" className="btn">
                    Explore All Tools
                </Link>
            </div>
        </article>
    );
}
