import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FigmaSection } from "@/components/sections/figma-section";
import { WorkflowSection } from "@/components/sections/workflow-section";
import { EducationSection } from "@/components/sections/education-section";
import { ContactSection } from "@/components/sections/contact-section";
import { MotionWrapper } from "@/components/animations/motion-wrapper";
import { profile } from "@/data/profile";

export default function HomePage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yamipatel.dev";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    jobTitle: profile.defaultRoleHeadline,
    email: `mailto:${profile.contact.email}`,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "India",
    },
    ...(profile.contact.linkedinUrl ? { sameAs: [profile.contact.linkedinUrl] } : {}),
  };

  return (
    <MotionWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ServicesSection />
        <FigmaSection />
        <ExperienceSection />
        <WorkflowSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionWrapper>
  );
}
