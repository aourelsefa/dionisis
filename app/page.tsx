import Header from "components/Header";
import Hero from "components/Hero";
import ServicesSection from "components/ServicesSection";
import WhyChooseSection from "components/WhyChooseSection";
import AboutTrustSection from "components/AboutTrustSection";
import GallerySection from "components/GallerySection";
import Reviews from "components/Reviews";
import CallToActionSection from "components/CallToActionSection";
import ContactSection from "components/ContactSection";
import Footer from "components/Footer";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <WhyChooseSection />
        <AboutTrustSection />
        <GallerySection />
        <Reviews />
        <CallToActionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
