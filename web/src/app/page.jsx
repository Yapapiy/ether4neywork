import { ThemeProvider, ThemeToggle } from "../theme/ThemeProviderAndToggle";
import Ether4Header from "@/components/Ether4Header";
import Ether4HeroSection from "@/components/Ether4HeroSection";
import Ether4ServicesSection from "@/components/Ether4ServicesSection";
import Ether4AboutSection from "@/components/Ether4AboutSection";
import Ether4PortfolioSection from "@/components/Ether4PortfolioSection";
import Ether4TestimonialsSection from "@/components/Ether4TestimonialsSection";
import Ether4ContactSection from "@/components/Ether4ContactSection";
import Ether4Footer from "@/components/Ether4Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0A0A]">
      {/* Header - Navigation */}
      <Ether4Header />

      {/* Hero Section - Technology that Connects the Future */}
      <Ether4HeroSection />

      {/* Services Section - Our Specialized Services */}
      <Ether4ServicesSection />

      {/* About Section - About Ether4 Network */}
      <Ether4AboutSection />

      {/* Portfolio Section - Our Project Portfolio */}
      <Ether4PortfolioSection />

      {/* Testimonials Section - Client Testimonials */}
      <Ether4TestimonialsSection />

      {/* Contact Section - Get in Touch */}
      <Ether4ContactSection />

      {/* Footer - Company Information and Links */}
      <Ether4Footer />
    </div>
  );
}
