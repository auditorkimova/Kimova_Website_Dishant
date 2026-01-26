
import dynamic from 'next/dynamic';

export const VideoShowcase = dynamic(() => import('@/components/Layouts/VideoShowcase').then(mod => mod.VideoShowcase), { ssr: true });
export const AuditWorkflow = dynamic(() => import('@/components/Layouts/AuditWorkflow').then(mod => mod.AuditWorkflow), { ssr: true });
export const HolographicSection = dynamic(() => import('@/components/Layouts/HolographicSection').then(mod => mod.HolographicSection), { ssr: true });
export const StreamParallax = dynamic(() => import('@/components/Layouts/StreamParallax').then(mod => mod.StreamParallax), { ssr: true });
export const AuditToolSlider = dynamic(() => import('@/components/Layouts/AuditToolSlider').then(mod => mod.AuditToolSlider), { ssr: true });
export const ImageGallery = dynamic(() => import('@/components/Layouts/AuditToolkit').then(mod => mod.ImageGallery), { ssr: true });
export const Footer = dynamic(() => import('@/components/Layouts/Footer').then(mod => mod.Footer), { ssr: true });
// export const MouseGradient = dynamic(() => import('@/components/ui/MouseGradient').then(mod => mod.MouseGradient), { ssr: false });
// export const SmoothScroll = dynamic(() => import('@/components/ui/SmoothScroll').then(mod => mod.SmoothScroll), { ssr: false });
