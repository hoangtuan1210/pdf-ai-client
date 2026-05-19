import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import CoreFeatures from "@/components/home/CoreFeatures";
import AdvancedAI from "@/components/home/AdvancedAI";
import DashboardPreview from "@/components/home/DashboardPreview";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-gray-200">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <CoreFeatures />
        <AdvancedAI />
        <DashboardPreview />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
