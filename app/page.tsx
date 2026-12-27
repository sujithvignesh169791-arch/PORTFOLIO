import dynamic from "next/dynamic";
import Nav from "@/components/layout/Nav";
import Scene from "@/components/layout/Scene";
import TunnelIntro from "@/components/sections/Intro/TunnelIntro";
import Hero from "@/components/sections/Hero/Hero";
import About from "@/components/sections/About/About";

const Journey = dynamic(() => import("@/components/sections/Journey/LightJourney"));
const DesignStack = dynamic(() => import("@/components/sections/Stack/DesignStack"));
const Work = dynamic(() => import("@/components/sections/Work/Work"));
const Experience = dynamic(() => import("@/components/sections/Experience/Experience"));
const Certifications = dynamic(() => import("@/components/sections/Certifications/Certifications"));

/*
 * THE STACK.
 *
 * Every frame is a Scene: a runway that owns scroll distance, holding a
 * sticky full-screen stage. Scenes are painted in ascending order, so the
 * next one rises from the bottom of the viewport and COVERS the one before
 * it — the previous frame stays put behind it rather than scrolling away.
 * Native sticky does the work, so the movement is exactly scrubbable: stop
 * halfway and the incoming frame stays halfway across.
 *
 * `runway` is the extra scroll length a scene needs for its interior to play
 * (tunnel travel, chapters, the card arc, the decks, the drift wall). A scene
 * with no runway is a single held frame that the next one covers straight
 * away.
 *
 * Connect is last and deliberately NOT a Scene: it is taller than the
 * viewport and ends the page, so it rises over the Gallery and then scrolls
 * naturally into the footer.
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* keepOnMobile: these three fill one screen at any size, so they stay
            cinematic frames on phones too. The rest release into normal flow —
            their mobile layouts are tall and a fixed frame would clip them. */}
        <Scene order={1} runway={6} id="intro" keepOnMobile>
          <TunnelIntro />
        </Scene>

        <Scene order={2} id="hero">
          <Hero />
        </Scene>

        <Scene order={3} id="about">
          <About />
        </Scene>

        <Scene order={4} runway={2} id="journey" keepOnMobile>
          <Journey />
        </Scene>

        <Scene order={5} id="stack">
          <DesignStack />
        </Scene>

        <Scene order={6} runway={1.2} id="work">
          <Work />
        </Scene>

        <Scene order={7} runway={0.2} id="experience">
          <Experience />
        </Scene>

        <Scene order={8} runway={1.8} id="credentials">
          <Certifications />
        </Scene>

        <footer id="contact" className="finalFrame">
          <p>SUJITHKUMAR P · FULL STACK DEVELOPER</p>
          <h2>Let’s <em>connect.</em></h2>
          <a href="mailto:sujithvignesh169791@gmail.com">sujithvignesh169791@gmail.com</a>
          <nav aria-label="Social and resume links">
            <a
              href="https://www.linkedin.com/in/sujith-kumar-a97241307"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/sujithvignesh169791-arch"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a href="/resume.pdf" download>
              Download resume ↓
            </a>
          </nav>
        </footer>
      </main>
    </>
  );
}
