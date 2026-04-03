import type { MetadataRoute } from 'next'
import { site } from '@/config/env'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = site.url

    return [
        {
            url: baseUrl,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/team`,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/schedule-demo`,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: '2026-04-03',
            changeFrequency: 'weekly',
            priority: 0.5,
        },
        // Services
        {
            url: `${baseUrl}/services/ai-audit`,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/services/audit-scribe`,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/services/policy-analyser`,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/services/ask-isms`,
            lastModified: '2026-04-03',
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        // Legal
        {
            url: `${baseUrl}/legal/impressum`,
            lastModified: '2026-04-03',
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/legal/privacy`,
            lastModified: '2026-04-03',
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/legal/cookies`,
            lastModified: '2026-04-03',
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/legal/terms`,
            lastModified: '2026-04-03',
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/legal/donotsell`,
            lastModified: '2026-04-03',
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/legal/hyperlink`,
            lastModified: '2026-04-03',
            changeFrequency: 'yearly',
            priority: 0.3,
        },
    ]
}
