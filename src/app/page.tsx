import Navbar from "@/components/Navbar";
import StackPanel from "@/components/StackPanel";
import HeroSection from "@/components/hero/HeroSection";
import KeyNumbers from "@/components/hero/KeyNumbers";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/about/AboutSection";
import ResultsSection from "@/components/results/ResultsSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import StackBelt from "@/components/StackBelt";
import PhotoWall from "@/components/PhotoWall";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/Footer";
import ElectricCursor from "@/components/ElectricCursor";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <ElectricCursor />
      <Navbar />
      <WhatsAppButton />
      <main>
        <StackPanel id="hero" place="first">
          <HeroSection />
        </StackPanel>
        <StackPanel>
          <KeyNumbers />
        </StackPanel>
        <StackPanel id="services">
          <ServicesSection />
        </StackPanel>
        <StackPanel id="about">
          <AboutSection />
        </StackPanel>
        <StackPanel id="testimonials">
          <ResultsSection />
        </StackPanel>
        <StackPanel id="projects">
          <ProjectsSection />
        </StackPanel>
        <StackPanel>
          <StackBelt />
          <PhotoWall />
        </StackPanel>
        <StackPanel id="contact" place="last">
          <ContactSection />
        </StackPanel>
      </main>
      <Footer />
    </>
  );
}
