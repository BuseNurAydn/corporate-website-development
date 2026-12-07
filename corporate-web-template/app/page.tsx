import Hero from "@/components/home/Hero";
import ProjectsSection from "@/components/home/ProjectsSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyGryvaxSection from "@/components/home/WhyGryvaxSection";

export default function HomePage() {
  return (
    <main className="w-full">
      <Hero />
      <ServicesSection/>
      <WhyGryvaxSection/>
      <ProjectsSection />
    </main>
  );
}