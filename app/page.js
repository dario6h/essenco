import { HeroSection } from "@/components/home";
import {
  AboutHeroSection,
  TimelineSection,
  WhyChooseUs,
} from "@/components/about";
import { ServicesGrid, OurProcess } from "@/components/services";
import { IndustriesList } from "@/components/industries";
import {
  ContactHero,
  ContactSection,
  ContactFAQ,
} from "@/components/contact";

export default function Home() {
  return (
    <main>
      {/* Home Section */}
      <div id="home">
        <HeroSection />
      </div>

      {/* About Section */}
      <div id="about">
        <AboutHeroSection />
        <TimelineSection />
        <WhyChooseUs />
      </div>

      {/* Services Section */}
      <div id="services">
        <ServicesGrid />
        <OurProcess />
      </div>

      {/* Industries Section */}
      <div id="industries">
        <IndustriesList />
      </div>

      {/* Contact Section */}
      <div id="contact">
        <ContactHero />
        <ContactSection />
        <ContactFAQ />
      </div>
    </main>
  );
}
