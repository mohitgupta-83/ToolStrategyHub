'use client';

import React, { useState, useMemo } from 'react';
import { FREE_LLM_PROVIDERS } from '@/lib/freeLlmProvidersData';

export default function FreeLlmDirectoryClient() {
    const [permanentlyFreeOnly, setPermanentlyFreeOnly] = useState(false);
    const [noCreditCardOnly, setNoCreditCardOnly] = useState(false);
    const [noInitialPaymentOnly, setNoInitialPaymentOnly] = useState(false);
    const [openAiCompatOnly, setOpenAiCompatOnly] = useState(false);
    const [freeModelsOnlyFilter, setFreeModelsOnlyFilter] = useState(false);
    const [commercialFilter, setCommercialFilter] = useState<'all' | 'commercial-ok' | 'noncommercial-only'>('all');
    const [rpdFilter, setRpdFilter] = useState<'all' | '1000plus' | '50plus'>('all');
    const [contextFilter, setContextFilter] = useState<'all' | '128k' | '1m'>('all');

    const filteredProviders = useMemo(() => {
        return FREE_LLM_PROVIDERS.filter((p) => {
            if (permanentlyFreeOnly && p.tierType !== 'permanent-free') return false;
            if (noCreditCardOnly && p.creditCardRequired) return false;
            if (noInitialPaymentOnly && p.initialPaymentRequired) return false;
            if (openAiCompatOnly && !p.openAICompat) return false;
            if (freeModelsOnlyFilter && !p.freeModelsOnly) return false;
            if (commercialFilter === 'commercial-ok' && !p.commercialAllowed) return false;
            if (commercialFilter === 'noncommercial-only' && p.commercialAllowed) return false;
            if (rpdFilter === '1000plus' && p.rpdNumeric < 1000) return false;
            if (rpdFilter === '50plus' && p.rpdNumeric < 50) return false;
            if (contextFilter === '128k' && p.contextMaxTokens < 128000) return false;
            if (contextFilter === '1m' && p.contextMaxTokens < 1000000) return false;
            return true;
        });
    }, [
        permanentlyFreeOnly,
        noCreditCardOnly,
        noInitialPaymentOnly,
        openAiCompatOnly,
        freeModelsOnlyFilter,
        commercialFilter,
        rpdFilter,
        contextFilter,
    ]);

    const resetFilters = () => {
        setPermanentlyFreeOnly(false);
        setNoCreditCardOnly(false);
        setNoInitialPaymentOnly(false);
        setOpenAiCompatOnly(false);
        setFreeModelsOnlyFilter(false);
        setCommercialFilter('all');
        setRpdFilter('all');
        setContextFilter('all');
    };

    const hasActiveFilters =
        permanentlyFreeOnly ||
        noCreditCardOnly ||
        noInitialPaymentOnly ||
        openAiCompatOnly ||
        freeModelsOnlyFilter ||
        commercialFilter !== 'all' ||
        rpdFilter !== 'all' ||
        contextFilter !== 'all';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {/* ── Interactive Directory Filter Panel ── */}
            <section
                id="directory-filters"
                style={{
                    padding: '1.75rem',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', margin: 0 }}>
                            Filter Free LLM API Directory
                        </h2>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0' }}>
                            Showing <strong style={{ color: 'var(--accent-primary)' }}>{filteredProviders.length}</strong> of {FREE_LLM_PROVIDERS.length} verified active providers (Last audited: Dec 10, 2026)
                        </p>
                    </div>
                    {hasActiveFilters && (
                        <button
                            onClick={resetFilters}
                            style={{
                                padding: '0.45rem 0.9rem',
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                backgroundColor: 'var(--bg-tertiary)',
                                color: 'var(--text-primary)',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-sm)',
                                cursor: 'pointer',
                            }}
                        >
                            Reset All Filters
                        </button>
                    )}
                </div>

                {/* Toggle Pill Checkboxes */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1.25rem' }}>
                    {[
                        { label: 'Permanently free tier', state: permanentlyFreeOnly, setter: setPermanentlyFreeOnly },
                        { label: 'No credit card', state: noCreditCardOnly, setter: setNoCreditCardOnly },
                        { label: 'No initial payment', state: noInitialPaymentOnly, setter: setNoInitialPaymentOnly },
                        { label: 'OpenAI-compatible API', state: openAiCompatOnly, setter: setOpenAiCompatOnly },
                        { label: 'Free/open-weight catalog only', state: freeModelsOnlyFilter, setter: setFreeModelsOnlyFilter },
                    ].map((toggle) => (
                        <button
                            key={toggle.label}
                            type="button"
                            onClick={() => toggle.setter(!toggle.state)}
                            style={{
                                padding: '0.5rem 0.9rem',
                                fontSize: '0.825rem',
                                fontWeight: 600,
                                borderRadius: 'var(--radius-full)',
                                border: toggle.state ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                                backgroundColor: toggle.state ? 'var(--accent-muted)' : 'var(--bg-primary)',
                                color: toggle.state ? 'var(--accent-primary)' : 'var(--text-secondary)',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease',
                            }}
                        >
                            {toggle.state ? '✓ ' : ''}{toggle.label}
                        </button>
                    ))}
                </div>

                {/* Dropdown Filters */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                            Free Requests / Day (RPD)
                        </label>
                        <select
                            value={rpdFilter}
                            onChange={(e) => setRpdFilter(e.target.value as 'all' | '1000plus' | '50plus')}
                            style={{ width: '100%', padding: '0.65rem 0.75rem', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: '0.875rem' }}
                        >
                            <option value="all">Any Daily Allowance</option>
                            <option value="1000plus">1,000+ Requests / Day (or 1M TPD)</option>
                            <option value="50plus">50+ Requests / Day</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                            Context Window
                        </label>
                        <select
                            value={contextFilter}
                            onChange={(e) => setContextFilter(e.target.value as 'all' | '128k' | '1m')}
                            style={{ width: '100%', padding: '0.65rem 0.75rem', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: '0.875rem' }}
                        >
                            <option value="all">Any Context Size</option>
                            <option value="128k">128K+ Tokens</option>
                            <option value="1m">1M+ Tokens</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                            Commercial-Use Restrictions
                        </label>
                        <select
                            value={commercialFilter}
                            onChange={(e) => setCommercialFilter(e.target.value as 'all' | 'commercial-ok' | 'noncommercial-only')}
                            style={{ width: '100%', padding: '0.65rem 0.75rem', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: '0.875rem' }}
                        >
                            <option value="all">All Usage Policies</option>
                            <option value="commercial-ok">Commercial Use Allowed (check provider ToS)</option>
                            <option value="noncommercial-only">Non-Commercial / Prototyping Only</option>
                        </select>
                    </div>
                </div>
            </section>

            {/* ── Section 2: Comparison Table ── */}
            <section>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
                    Provider Comparison Matrix
                </h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                    Verified against official provider rate-limit documentation as of <strong style={{ color: 'var(--text-primary)' }}>December 10, 2026</strong>. Permanent free tiers and non-commercial prototyping tiers are explicitly separated.
                </p>

                {filteredProviders.length === 0 ? (
                    <div style={{ padding: '2.5rem', textAlign: 'center', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>No providers match all selected filter combinations.</p>
                        <button onClick={resetFilters} className="btn" style={{ padding: '0.6rem 1.25rem', fontSize: '0.875rem' }}>
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                            <thead>
                                <tr style={{ backgroundColor: 'var(--bg-secondary)' }}>
                                    {['Provider & Classification', 'Free Models', 'RPM', 'Daily / Monthly Cap', 'Context', 'OpenAI SDK', 'Commercial OK', 'Verified'].map((h) => (
                                        <th key={h} style={{ padding: '0.875rem 1rem', textAlign: 'left', color: 'var(--text-primary)', fontWeight: '600', borderBottom: '1px solid var(--border-color)', whiteSpace: 'nowrap' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProviders.map((p, i) => (
                                    <tr key={p.id} style={{ borderBottom: i < filteredProviders.length - 1 ? '1px solid var(--border-color)' : 'none', backgroundColor: i % 2 === 0 ? 'transparent' : 'var(--bg-secondary)' }}>
                                        <td style={{ padding: '0.875rem 1rem', color: 'var(--text-primary)', fontWeight: '600', minWidth: '185px' }}>
                                            <div>{p.name}</div>
                                            <span style={{ fontSize: '0.7rem', color: p.tierType === 'permanent-free' ? 'var(--accent-primary)' : '#f59e0b', fontWeight: 500 }}>
                                                {p.tierLabel}
                                            </span>
                                        </td>
                                        <td style={{ padding: '0.875rem 1rem', color: 'var(--text-secondary)', minWidth: '180px' }}>{p.models.slice(0, 2).join(', ')}{p.models.length > 2 ? '…' : ''}</td>
                                        <td style={{ padding: '0.875rem 1rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{p.rpm}</td>
                                        <td style={{ padding: '0.875rem 1rem', color: 'var(--text-secondary)', minWidth: '160px' }}>{p.rpd}</td>
                                        <td style={{ padding: '0.875rem 1rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{p.context}</td>
                                        <td style={{ padding: '0.875rem 1rem', textAlign: 'center' }}>
                                            {p.openAICompat
                                                ? <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>✓</span>
                                                : <span style={{ color: 'var(--text-secondary)' }}>✗</span>}
                                        </td>
                                        <td style={{ padding: '0.875rem 1rem', textAlign: 'center' }}>
                                            {p.commercialAllowed
                                                ? <span style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>Yes*</span>
                                                : <span style={{ color: '#f59e0b', fontWeight: '600' }}>No</span>}
                                        </td>
                                        <td style={{ padding: '0.875rem 1rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', fontSize: '0.75rem' }}>
                                            <div>{p.verifiedDate}</div>
                                            <a href={p.rateLimitsUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}>
                                                Docs ↗
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    *Commercial OK on free tiers remains subject to strict daily rate caps, zero-SLA disclaimers, and provider data-logging rules. For customer-facing SLAs, switch to paid billing or self-hosted endpoints.
                </p>
            </section>

            {/* ── Section 3: Per-provider deep dives ── */}
            <section>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                    Provider Deep-Dives ({filteredProviders.length} Shown)
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {filteredProviders.map((p) => (
                        <div key={p.id} style={{ padding: '1.75rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: 0 }}>{p.name}</h3>
                                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                                        Classification: <strong style={{ color: p.tierType === 'permanent-free' ? 'var(--accent-primary)' : '#f59e0b' }}>{p.tierLabel}</strong> · Last verified: {p.verifiedDate}
                                    </div>
                                </div>
                                <span style={{ fontSize: '0.75rem', fontWeight: '600', color: p.badgeColor, backgroundColor: 'var(--bg-tertiary)', border: `1px solid ${p.badgeColor}`, borderRadius: 'var(--radius-full)', padding: '0.2rem 0.75rem', whiteSpace: 'nowrap' }}>
                                    {p.badge}
                                </span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
                                <div style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>Best for</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{p.bestFor}</div>
                                </div>
                                <div style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                                    <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>Available Free Models</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{p.models.join(' · ')}</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-primary)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
                                    {p.rpm}
                                </span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-primary)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
                                    {p.rpd}
                                </span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-primary)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
                                    {p.context}
                                </span>
                                {p.openAICompat && (
                                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', backgroundColor: 'var(--accent-muted)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--accent-primary)' }}>
                                        OpenAI-compatible
                                    </span>
                                )}
                                {!p.dataTraining && (
                                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', backgroundColor: 'var(--accent-muted)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--accent-primary)' }}>
                                        No free-tier model training
                                    </span>
                                )}
                                {!p.commercialAllowed && (
                                    <span style={{ fontSize: '0.8rem', color: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.1)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid rgba(245,158,11,0.4)' }}>
                                        Non-commercial only
                                    </span>
                                )}
                            </div>

                            <div style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--text-secondary)', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                <strong style={{ color: 'var(--text-primary)' }}>Key limitation & usage terms:</strong> {p.limitation} ({p.commercialNote}).
                            </div>

                            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginTop: '1rem', fontSize: '0.875rem' }}>
                                <a href={p.docsUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}>
                                    Provider Console ↗
                                </a>
                                <a href={p.rateLimitsUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline' }}>
                                    Official Rate Limit Docs ↗
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Retired & Restricted Platform Notices (Historical Archive) ── */}
            <section style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                    Retired & Credit-Gated Platforms (Historical Changelog — Dec 2026)
                </h3>
                <ul style={{ paddingLeft: '1.25rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    <li>
                        <strong style={{ color: 'var(--text-primary)' }}>GitHub Models (Retired):</strong> Previously offered free prototyping limits (~10 RPM / ~150 RPD), but GitHub officially retired the standalone GitHub Models playground, catalog, and inference API in favor of <strong style={{ color: 'var(--text-primary)' }}>Azure AI Foundry</strong>. Removed from active recommendations above.
                    </li>
                    <li>
                        <strong style={{ color: 'var(--text-primary)' }}>Hugging Face Inference Providers (Credit-Gated):</strong> Legacy unauthenticated free serverless LLM inference has shifted to pay-as-you-go partner credits (or a $9/mo PRO subscription with ~$2 monthly credits). Free accounts retain Hub downloads and <strong style={{ color: 'var(--text-primary)' }}>ZeroGPU Spaces</strong> (~5 min/day interactive UI quota), rather than a free LLM REST API.
                    </li>
                </ul>
            </section>
        </div>
    );
}
