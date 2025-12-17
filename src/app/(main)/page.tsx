import { ImageGallery } from "@/components/Layouts/Audit_Toolkit";
import { AuditToolSlider } from "@/components/Layouts/Audit_Toolkit1";
import { AuditWorkflow } from "@/components/Layouts/Audit_workflow";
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
