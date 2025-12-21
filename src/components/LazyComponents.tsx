/**
 * Lazy-loaded component exports for better code splitting and performance
 * Import these instead of direct imports for heavy components
 */

import dynamic from 'next/dynamic';

// Lazy load VideoShowcase with loading state
export const VideoShowcase = dynamic(
    () => import('@/components/Layouts/VideoShowcase').then(mod => ({ default: mod.VideoShowcase })),
    {
        loading: () => (
            <div className="min-h-[600px] flex items-center justify-center bg-[var(--color-surface)]">
                <div className="animate-pulse text-[var(--color-secondary-surface)]">Loading video...</div>
            </div>
        ),
        ssr: true,
    }
);

// Lazy load AuditWorkflow
export const AuditWorkflow = dynamic(
    () => import('@/components/Layouts/AuditWorkflow').then(mod => ({ default: mod.AuditWorkflow })),
    {
        loading: () => (
            <div className="min-h-[800px] flex items-center justify-center bg-[var(--color-surface)]">
                <div className="animate-pulse text-[var(--color-secondary-surface)]">Loading workflow...</div>
            </div>
        ),
        ssr: true,
    }
);
