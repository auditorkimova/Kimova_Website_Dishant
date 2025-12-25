
import dynamic from 'next/dynamic';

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
