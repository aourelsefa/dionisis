import Header from "components/Header";
import Hero from "components/Hero";
import ServicesSection from "components/ServicesSection";
import PartnersSection from "components/PartnersSection";
import WhyChooseSection from "components/WhyChooseSection";
import GallerySection from "components/GallerySection";
import Reviews from "components/Reviews";
import CallToActionSection from "components/CallToActionSection";
import ContactSection from "components/ContactSection";
import ServiceAreasSection from "components/ServiceAreasSection";
import Footer from "components/Footer";
import LocalBusinessJsonLd from "components/LocalBusinessJsonLd";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <LocalBusinessJsonLd />
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <PartnersSection />
        <WhyChooseSection />
        <GallerySection />
        <Reviews />
        <ServiceAreasSection />
        <CallToActionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
