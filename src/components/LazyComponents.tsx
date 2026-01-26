
import dynamic from 'next/dynamic';

const LoadingPlaceholder = ({ height = "600px" }: { height?: string }) => (
    <div className={`w-full flex items-center justify-center bg-[var(--color-surface)]`} style={{ minHeight: height }}>
        <div className="animate-pulse text-[var(--color-secondary-surface)]">Loading...</div>
    </div>
);

export const VideoShowcase = dynamic(
    () => import('@/components/Layouts/VideoShowcase').then(mod => ({ default: mod.VideoShowcase })),
    {
        loading: () => <LoadingPlaceholder />,
        ssr: true,
    }
);

export const AuditWorkflow = dynamic(
    () => import('@/components/Layouts/AuditWorkflow').then(mod => ({ default: mod.AuditWorkflow })),
    {
        loading: () => <LoadingPlaceholder height="800px" />,
        ssr: true,
    }
);

export const HolographicSection = dynamic(
    () => import('@/components/Layouts/HolographicSection').then(mod => ({ default: mod.HolographicSection })),
    {
        loading: () => <LoadingPlaceholder height="800px" />,
        ssr: true,
    }
);

export const StreamParallax = dynamic(
    () => import('@/components/Layouts/StreamParallax').then(mod => ({ default: mod.StreamParallax })),
    {
        loading: () => <LoadingPlaceholder height="300px" />,
        ssr: true,
    }
);

export const AuditToolSlider = dynamic(
    () => import('@/components/Layouts/AuditToolSlider').then(mod => ({ default: mod.AuditToolSlider })),
    {
        loading: () => <LoadingPlaceholder height="100vh" />, // This component is usually tall
        ssr: true,
    }
);

export const ImageGallery = dynamic(
    () => import('@/components/Layouts/AuditToolkit').then(mod => ({ default: mod.ImageGallery })),
    {
        loading: () => <LoadingPlaceholder height="600px" />,
        ssr: true,
    }
);

export const Footer = dynamic(
    () => import('@/components/Layouts/Footer').then(mod => ({ default: mod.Footer })),
    {
        ssr: true, // Footer is fine to SSR, but lazy loading helps initial hydration for the rest of the page
    }
);
