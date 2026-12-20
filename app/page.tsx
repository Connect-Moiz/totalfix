import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PaintingPlumbingServices from "@/components/Painting$PlumbingServices";
import WhyChoose from "@/components/WhyChoose";
import HowItWorks from "@/components/HowItWorks";
import Areas from "@/components/Areas";
import About from "@/components/About";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.fullName,
  url: site.url,
  telephone: site.phone,
  description: "Electrical, wall painting, plumbing and home maintenance services across Dubai.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Technical and Home Maintenance Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electrical Services" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wall Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Plumbing Services" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Home Maintenance" } },
    ],
  },
  areaServed: { "@type": "City", name: "Dubai" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    ],
    opens: "24 Hours",
   
  },
};

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <TopBar />
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <PaintingPlumbingServices />
        <WhyChoose />
        <HowItWorks />
        <Areas />
        <About />
        <CtaSection />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
