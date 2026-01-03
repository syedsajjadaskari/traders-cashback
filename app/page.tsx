import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import FeaturedBrokers from "@/components/FeaturedBrokers";
import RebateCalculator from "@/components/RebateCalculator";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <FeaturedBrokers />
        <RebateCalculator />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
