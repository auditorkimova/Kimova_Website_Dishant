import { ImageGallery } from "@/components/Layouts/AuditToolkit";
import { AuditToolSlider } from "@/components/Layouts/AuditToolSlider";
import { Footer } from "@/components/Layouts/Footer";
import { Header } from "@/components/Layouts/Header";
import { HeroBanner } from "@/components/Layouts/HeroBanner";
import { HolographicSection } from "@/components/Layouts/HolographicSection";
import { StreamParallax } from "@/components/Layouts/StreamParallax";
// Lazy-loaded heavy components for better performance
import { VideoShowcase, AuditWorkflow } from "@/components/LazyComponents";

export default function Home() {
    return (
        <>
            <Header />
            <HeroBanner />
            <ImageGallery />
            <HolographicSection />
            <AuditWorkflow />
            <VideoShowcase />
            <AuditToolSlider />
            <StreamParallax />
            <Footer />
        </>
    );
}
