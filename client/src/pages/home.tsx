import Header from "@/components/header";
import Hero from "@/components/hero";
import WhySustainWyse from "@/components/why-sustainwyse";
import WhatWeDo from "@/components/what-we-do";
import HowItWorks from "@/components/how-it-works";
import PlatformFeatures from "@/components/platform-features";
import WhoItsFor from "@/components/who-its-for";
import AIEngine from "@/components/ai-engine";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import FinalCTA from "@/components/final-cta";
import About from "@/components/about";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <WhySustainWyse />
      <WhatWeDo />
      <HowItWorks />
      <PlatformFeatures />
      <WhoItsFor />
      <AIEngine />
      <Pricing />
      <Testimonials />
      <FinalCTA />
      <About />
      <Footer />
    </div>
  );
}
