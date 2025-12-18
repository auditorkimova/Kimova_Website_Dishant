import { ImageGallery } from "@/components/Layouts/AuditToolkit";
import { AuditToolSlider } from "@/components/Layouts/AuditToolSlider";
import { AuditWorkflow } from "@/components/Layouts/AuditWorkflow";
import { VideoShowcase } from "@/components/Layouts/VideoShowcase";
import { Footer } from "@/components/Layouts/Footer";
import { Header } from "@/components/Layouts/Header";
import { HeroBanner } from "@/components/Layouts/HeroBanner";
import { HolographicSection } from "@/components/Layouts/HolographicSection";
import { StreamParallax } from "@/components/Layouts/StreamParallax";

export default function Home() {
    return (
        <>
            <Header />
            <HeroBanner />
            <ImageGallery />
            <StreamParallax />
            <HolographicSection />
            <AuditWorkflow />
            <VideoShowcase />
            <AuditToolSlider />
            <Footer />
        </>
    );
}
