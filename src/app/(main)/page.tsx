
import { Header } from "@/components/Layouts/Header";
import { HeroBanner } from "@/components/Layouts/HeroBanner";
// Lazy-loaded heavy components for better performance
import {
    ImageGallery,
    AuditToolSlider,
    VideoShowcase,
    AuditWorkflow,
    HolographicSection,
    StreamParallax,
    Footer
} from "@/components/LazyComponents";

export default function Home() {
    return (
        <>
            <Header />
            <HeroBanner />
            <VideoShowcase />
            <ImageGallery />
            <HolographicSection />
            <AuditWorkflow />
            <AuditToolSlider />
            <StreamParallax />
            <Footer />
        </>
    );
}
