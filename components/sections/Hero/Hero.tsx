"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Download,
  Eye,
  FolderGit2,
  Layers,
  Mail,
  Server,
  Sparkles,
  Trophy,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon, SkillBrandIcon } from "@/components/ui/BrandIcons";
import { loadGsap, prefersReducedMotion, EASE } from "@/lib/gsap";
import { PERSON } from "@/lib/site";
import { scrollToHash } from "@/lib/lenis";
import Button from "@/components/ui/Button";
import { usePortfolioModals } from "@/components/ui/PortfolioModalsContext";
import styles from "./Hero.module.css";

const ACHIEVEMENTS = [
  {
    value: "2",
    label: "Featured AI Projects",
    sub: "LEXIAI · AI Monk",
    icon: FolderGit2,
  },
  {
    value: "1",
    label: "Completed Internship",
    sub: "ULektz · Feb 2025",
    icon: Briefcase,
  },
  {
    value: "2",
    label: "Certifications",
    sub: "Web Dev · Applied AI",
    icon: Award,
  },
  {
    value: "Top 10",
    label: "Hackathon Finishes",
    sub: "Multiple Competitions",
    icon: Trophy,
  },
];

const FLOATING_TECH = [
  {
    name: "React.js",
    icon: Code2,
    posClass: "floatTL",
    depth: 0.028,
  },
  {
    name: "Python",
    icon: Cpu,
    posClass: "floatTR",
    depth: 0.032,
  },
  {
    name: "FastAPI",
    icon: Sparkles,
    posClass: "floatML",
    depth: 0.022,
  },
  {
    name: "Node.js",
    icon: Server,
    posClass: "floatMR",
    depth: 0.026,
  },
  {
    name: "Docker",
    icon: Layers,
    posClass: "floatBL",
    depth: 0.03,
  },
  {
    name: "SQL",
    icon: Database,
    posClass: "floatBR",
    depth: 0.024,
  },
] as const;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { openResume } = usePortfolioModals();

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const compactMobile = window.matchMedia(
      "(max-width: 767px), (hover: none) and (pointer: coarse)"
    ).matches;
    if (compactMobile) return;

    let alive = true;
    let cleanup: (() => void) | null = null;

    void loadGsap().then(({ gsap }) => {
      if (!alive) return;
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: EASE.outExpo, immediateRender: false },
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
        });

        tl.from(`.${styles.copyCol} > *`, { x: -34, autoAlpha: 0, duration: 0.85, stagger: 0.08 }, 0)
          .from(`.${styles.stage}`, { x: 34, autoAlpha: 0, duration: 0.95 }, 0.1)
          .from(`.${styles.floatChip}`, { scale: 0.86, autoAlpha: 0, duration: 0.7, stagger: 0.06 }, 0.28)
          .from(`.${styles.statCard}`, { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.07 }, 0.3);

        const floatTweens = gsap.utils.toArray<HTMLElement>(`.${styles.floatChip}`).map((chip, i) =>
          gsap.to(chip, {
            y: i % 2 === 0 ? -8 : 8,
            duration: 3 + (i % 3) * 0.7,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            delay: i * 0.25,
          })
        );

        const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
        const setters = layers.map((layer) => ({
          depth: Number(layer.dataset.depth),
          x: gsap.quickTo(layer, "x", { duration: 1.0, ease: "power3.out" }),
          y: gsap.quickTo(layer, "y", { duration: 1.0, ease: "power3.out" }),
        }));

        let visible = true;
        const io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          floatTweens.forEach((tw) => (visible ? tw.resume() : tw.pause()));
        });
        io.observe(el);

        const finePointer = window.matchMedia("(pointer: fine)").matches;
        const onMove = (e: MouseEvent) => {
          if (!visible || !finePointer) return;
          const cx = (e.clientX / window.innerWidth - 0.5) * 2;
          const cy = (e.clientY / window.innerHeight - 0.5) * 2;
          setters.forEach((s) => {
            s.x(cx * s.depth * 90);
            s.y(cy * s.depth * 55);
          });
        };

        if (finePointer) window.addEventListener("mousemove", onMove, { passive: true });

        return () => {
          io.disconnect();
          if (finePointer) window.removeEventListener("mousemove", onMove);
        };
      }, el);

      cleanup = () => ctx.revert();
    });

    return () => {
      alive = false;
      cleanup?.();
    };
  }, []);

  return (
    <section className={styles.hero} id="home" ref={root}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left column: Identity, Tagline, CTAs */}
          <div className={styles.copyCol}>
            <div className={styles.statusPill}>
              <span className={styles.pulseDot} aria-hidden="true" />
              <span>{PERSON.jobTitle} · B.E. CSE (2027)</span>
            </div>

            <h1 className={styles.h1}>
              {PERSON.name}
              <span className={styles.roleLine}>
                Full Stack <em className={styles.serif}>Developer.</em>
              </span>
            </h1>

            <p className={styles.sub}>{PERSON.tagline}</p>

            {/* Primary & Secondary CTAs */}
            <div className={styles.ctaRow}>
              <Button href="#work" variant="primary" arrow>
                Explore My Work
              </Button>
              <button
                type="button"
                onClick={openResume}
                className={styles.secondaryBtn}
              >
                <Eye className="h-4 w-4 text-(--accent)" />
                <span>View Resume</span>
              </button>
              <a
                href="/resume.pdf"
                download
                className={styles.secondaryBtn}
              >
                <Download className="h-4 w-4 text-(--accent)" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Connect & Social Links */}
            <div className={styles.socialRow}>
              <a href="#contact" className={styles.connectChip}>
                <Mail className="h-3.5 w-3.5 text-(--accent)" />
                <span>Let&apos;s Connect</span>
              </a>
              <a
                href={PERSON.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSON.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right column: Enlarged Original Portrait + Glass Halo Arch + Floating Tech Icons */}
          <div className={styles.stage}>
            <div className={styles.haloOuter} aria-hidden="true" />
            <div className={styles.archFrame} data-depth="0.015" aria-hidden="true">
              <div className={styles.archInner} />
            </div>

            <Image
              className={styles.portrait}
              src="/images/portrait.png"
              alt="Sujithkumar P — Full Stack Developer"
              width={1142}
              height={1378}
              sizes="(max-width: 768px) 84vw, (max-width: 1200px) 44vw, 500px"
              priority
              data-depth="0.028"
            />

            {FLOATING_TECH.map((tech) => {
              const Icon = tech.icon;
              return (
                <button
                  key={tech.name}
                  type="button"
                  onClick={() => scrollToHash("#skills")}
                  data-depth={tech.depth}
                  className={`${styles.floatChip} ${styles[tech.posClass]}`}
                  title={`View ${tech.name} in Skills`}
                >
                  {tech.name === "SQL" ? (
                    <Icon className="h-3.5 w-3.5 text-(--accent)" />
                  ) : (
                    <SkillBrandIcon name={tech.name} className="h-3.5 w-3.5" />
                  )}
                  <span>{tech.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Bento Achievement Strip */}
        <div className={styles.statsGrid}>
          {ACHIEVEMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className={styles.statCard}>
                <div className={styles.statHead}>
                  <span className={styles.statIconWrap}>
                    <Icon className="h-4 w-4 text-(--accent)" />
                  </span>
                  <span className={styles.statValue}>{item.value}</span>
                </div>
                <p className={styles.statLabel}>{item.label}</p>
                <p className={styles.statSub}>{item.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
