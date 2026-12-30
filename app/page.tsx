import { Suspense } from "react";
import Nav from "@/components/layout/Nav";
import Scene from "@/components/layout/Scene";
import TunnelIntro from "@/components/sections/Intro/TunnelIntro";
import Hero from "@/components/sections/Hero/Hero";
import About from "@/components/sections/About/About";
import DesignStack from "@/components/sections/Stack/DesignStack";
import Work from "@/components/sections/Work/Work";
import CareerTimeline from "@/components/sections/Timeline/CareerTimeline";
import AchievementsSection from "@/components/sections/Achievements/AchievementsSection";
import GitHubDashboard from "@/components/sections/GitHub/GitHubDashboard";
import ContactSection from "@/components/sections/Contact/ContactSection";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content" className="relative z-5">
        {/* Bounded containing block so #intro's sticky hold unsticks cleanly before #home */}
        <div className="relative z-10 overflow-x-clip">
          <Scene order={1} runway={1.5} id="intro" keepOnMobile>
            <TunnelIntro />
          </Scene>
        </div>
        <Hero />
        <Suspense fallback={null}>
          <About />
        </Suspense>
        <Suspense fallback={null}>
          <DesignStack />
        </Suspense>
        <Suspense fallback={null}>
          <Work />
        </Suspense>
        <Suspense fallback={null}>
          <CareerTimeline />
        </Suspense>
        <Suspense fallback={null}>
          <AchievementsSection />
        </Suspense>
        <Suspense fallback={null}>
          <GitHubDashboard />
        </Suspense>
        <Suspense fallback={null}>
          <ContactSection />
        </Suspense>
      </main>
    </>
  );
}
