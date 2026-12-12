import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { ProjectsSection } from "@/components/sections/projects-section";
import { MotionWrapper } from "@/components/animations/motion-wrapper";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore frontend engineering case studies by Yami Patel including Aookly, DrQure Healthcare, Apex SaaS, Apex Admin Panel, and React applications.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <MotionWrapper>
      <Navbar />
      <main className="flex-1">
        <ProjectsSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionWrapper>
  );
}
