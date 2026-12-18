import { MetadataRoute } from 'next';
import { getSubstantiveArticles } from '@/lib/contentRegistry';
import { toolsRegistry } from '@/lib/toolsRegistry';
import { getAlternativesSlugs } from '@/lib/articleEngine';
import { getAllAiArticleSlugs, getAllAiCompareSlugs, getAllAiResourceSlugs } from '@/lib/aiSeoRegistry';

const BASE_URL = 'https://toolstrategyhub.com';

const CORE_LAST_MODIFIED = new Date('2026-12-17T00:00:00Z');
const GUIDE_LAST_MODIFIED = new Date('2026-11-15T00:00:00Z');

const HUB_SLUGS = [
    'startup-tools',
    'pricing-tools',
    'operations-tools',
    'creator-tools',
    'research-tools'
];

const PILLAR_GUIDES = [
    'startup-validation',
    'pricing-strategy',
    'creator-monetization',
    'business-decision-making'
];

const STATIC_GUIDES = [
    'best-free-llm-apis',
    'best-startup-tools',
    'best-strategy-for-startup-validation',
    'business-calculators',
    'business-planning-tools',
    'business-valuation-multiples',
    'common-mistakes-in-freelance-pricing',
    'common-startup-financial-mistakes',
    'creator-growth-tools',
    'decision-making-tools',
    'freelance-pricing-for-beginners',
    'how-investors-value-startups',
    'how-llm-pricing-works',
    'how-much-ram-for-local-llms',
    'how-to-build-a-startup-financial-model',
    'how-to-calculate-break-even-point',
    'how-to-calculate-conversion-rate',
    'how-to-calculate-customer-lifetime-value',
    'how-to-calculate-startup-runway',
    'how-to-estimate-market-size',
    'how-to-measure-marketing-roi',
    'how-to-price-a-saas-product',
    'how-to-reduce-token-costs',
    'how-to-validate-startup-idea',
    'how-to-value-a-business',
    'ltv-cac-ratio-explained',
    'market-research-tools',
    'marketing-metrics-calculators',
    'pricing-strategy-tools',
    'product-strategy-tools',
    'saas-pricing-mistakes',
    'startup-finance-tools',
    'startup-financial-metrics',
    'startup-valuation-methods',
    'tools-every-startup-founder-needs',
    'tools-for-founders',
    'what-are-ai-tokens',
    'what-is-context-window',
];

const STATIC_COMPARES = [
    'fixed-pricing-vs-usage-pricing',
    'ltv-vs-cac',
    'market-sizing-top-down-vs-bottom-up',
    'bottom-up-market-sizing-example',
    'how-to-calculate-tam-sam-som',
    'market-sizing-formula-explained',
    'saas-pricing-vs-freemium',
    'saas-pricing-vs-one-time-pricing',
    'startup-burn-rate-vs-runway',
    'startup-runway-calculator-vs-spreadsheet',
];

export default function sitemap(): MetadataRoute.Sitemap {
    // 1. Static Core & Index Pages
    const staticPages: MetadataRoute.Sitemap = [
        { url: `${BASE_URL}/`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'daily', priority: 1.0 },
        { url: `${BASE_URL}/tools`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${BASE_URL}/categories`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${BASE_URL}/guides`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${BASE_URL}/compare`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${BASE_URL}/blog`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ai-tools`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${BASE_URL}/ai-tools/llm-apis`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ai-tools/agent-skills`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ai-tools/free-apis`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ai-tools/resources`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${BASE_URL}/ai-tools/ai-model-explorer`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.9 },
        { url: `${BASE_URL}/ai-tools/token-calculator`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ai-tools/llm-cost-calculator`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ai-tools/ai-agent-cost-calculator`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ai-tools/context-window-calculator`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ai-tools/llm-ram-calculator`, lastModified: CORE_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
        ...HUB_SLUGS.map(slug => ({
            url: `${BASE_URL}/${slug}`,
            lastModified: CORE_LAST_MODIFIED,
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        }))
    ];

    // 2. Tools Pages (all 77 functional interactive tools)
    const toolPages: MetadataRoute.Sitemap = toolsRegistry.map((tool) => ({
        url: `${BASE_URL}/tools/${tool.slug}`,
        lastModified: CORE_LAST_MODIFIED,
        changeFrequency: 'weekly',
        priority: tool.featured ? 0.8 : 0.7,
    }));

    // 3. Category Pages
    const dynamicCategories = Array.from(new Set(
        toolsRegistry.map(t => t.category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''))
    ));
    const categoryPages: MetadataRoute.Sitemap = dynamicCategories.map(slug => ({
        url: `${BASE_URL}/categories/${slug}`,
        lastModified: CORE_LAST_MODIFIED,
        changeFrequency: 'weekly',
        priority: 0.9,
    }));

    // 4. Curated Comparison Pages (no generic template clones)
    const comparisonPages: MetadataRoute.Sitemap = [
        ...STATIC_COMPARES.map(slug => ({
            url: `${BASE_URL}/compare/${slug}`,
            lastModified: GUIDE_LAST_MODIFIED,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
        ...getAllAiCompareSlugs().map(slug => ({
            url: `${BASE_URL}/compare/${slug}`,
            lastModified: GUIDE_LAST_MODIFIED,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
    ];

    // 5. Curated Guides & Substantive Articles (no thin stubs or articleEngine clones)
    const substantiveToolArticles = getSubstantiveArticles();

    const guidePages: MetadataRoute.Sitemap = [
        ...PILLAR_GUIDES.map(slug => ({
            url: `${BASE_URL}/guides/${slug}`,
            lastModified: GUIDE_LAST_MODIFIED,
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        })),
        ...getAlternativesSlugs().map(slug => ({
            url: `${BASE_URL}/guides/${slug}`,
            lastModified: CORE_LAST_MODIFIED,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        })),
        ...STATIC_GUIDES.map(slug => ({
            url: `${BASE_URL}/guides/${slug}`,
            lastModified: GUIDE_LAST_MODIFIED,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        })),
        ...getAllAiArticleSlugs().map(slug => ({
            url: `${BASE_URL}/guides/${slug}`,
            lastModified: GUIDE_LAST_MODIFIED,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        })),
        ...substantiveToolArticles.map(article => ({
            url: `${BASE_URL}/tools/${article.toolSlug}/${article.slug}`,
            lastModified: new Date(article.lastUpdated),
            changeFrequency: 'weekly' as const,
            priority: 0.6,
        })),
    ];

    // 6. Resources Pages
    const resourcePages: MetadataRoute.Sitemap = getAllAiResourceSlugs().map(slug => ({
        url: `${BASE_URL}/resources/${slug}`,
        lastModified: GUIDE_LAST_MODIFIED,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Combined unique routes
    const allRoutes = [
        ...staticPages,
        ...toolPages,
        ...categoryPages,
        ...comparisonPages,
        ...guidePages,
        ...resourcePages
    ];

    // Final deduplication by URL
    const uniqueRoutesMap = new Map<string, MetadataRoute.Sitemap[0]>();
    for (const route of allRoutes) {
        uniqueRoutesMap.set(route.url, route);
    }

    return Array.from(uniqueRoutesMap.values());
}
