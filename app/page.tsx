import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import LogoCloud from "@/components/landing/LogoCloud";
import Stats from "@/components/landing/Stats";
import Problems from "@/components/landing/Problems";
import Solution from "@/components/landing/Solution";
import Features from "@/components/landing/Features";
import AISection from "@/components/landing/AISection";
import StudyPlanner from "@/components/landing/StudyPlanner";
import SmartReview from "@/components/landing/SmartReview";
import Mockups from "@/components/landing/Mockups";
import DashboardPreview from "@/components/landing/DashboardPreview";
import Simulados from "@/components/landing/Simulados";
import Timeline from "@/components/landing/Timeline";
import Comparison from "@/components/landing/Comparison";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Stats />
        <Problems />
        <Solution />
        <Features />
        <AISection />
        <StudyPlanner />
        <SmartReview />
        <Mockups />
        <DashboardPreview />
        <Simulados />
        <Timeline />
        <Comparison />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
