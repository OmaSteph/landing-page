import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero"; 
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import QuoteGenerator from "@/components/Quote";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <QuoteGenerator />
      <CTA />
      <Footer />
    </main>
  );
}