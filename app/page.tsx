import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Features from "@/components/features/Features";
import Services from "@/components/services/Services";
import Stats from "@/components/stats/Stats";
import WhyChoose from "@/components/whychoose/WhyChoose";
import Pricing from "@/components/pricing/Pricing";
import Portfolio from "@/components/portfolio/Portfolio";
import Testimonials from "@/components/testimonials/Testimonials";
import Countries from "@/components/countries/Countries";
import FAQ from "@/components/faq/FAQ";
import CTA from "@/components/cta/CTA";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";
import BackToTop from "@/components/backtotop/BackToTop";


export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <Stats />
      <WhyChoose />
      <Pricing />
      <Portfolio />
      <Testimonials />
      <Countries />
      <FAQ />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </main>
  );
}