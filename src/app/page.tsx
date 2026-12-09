"use client";

import ThemeWatcher from "@/components/ThemeWatcher";
import BackgroundFX from "@/components/BackgroundFX";
import NavRail from "@/components/NavRail";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/sections/Hero";
import WebSection from "@/components/sections/WebSection";
import SecuritySection from "@/components/sections/SecuritySection";
import EducationSection from "@/components/sections/EducationSection";
import PythonSection from "@/components/sections/PythonSection";
import InfraSection from "@/components/sections/InfraSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <ThemeWatcher />
      <ScrollProgress />
      <BackgroundFX />
      <NavRail />

      <main>
        <Hero />
        <WebSection />
        <PythonSection />
        <SecuritySection />
        <EducationSection />
        <InfraSection />
        <ExperienceSection />
        <PortfolioSection />
        <ContactSection />
      </main>
    </>
  );
}
