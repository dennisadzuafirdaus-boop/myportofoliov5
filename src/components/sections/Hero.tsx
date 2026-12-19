"use client";

import Particles from "../ui/Particles";
import AnimatedContent from "../ui/AnimatedContent";
import SplitText from "../ui/SplitText";
import BlurText from "../ui/BlurText";
import FadeContent from "../ui/FadeContent";
import RotatingText from "../ui/RotatingText";

export default function Hero() {
  const handleAnimationComplete = () => {};

  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#121513] text-[#ecefec]">
      <div className="absolute inset-0 z-0 opacity-70">
        <Particles
          particleColors={["#8FD0A8", "#4F8A6A", "#ecefec"]}
          particleCount={120}
          particleSpread={12}
          speed={0.08}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      <div className="pointer-events-none absolute right-[-12rem] top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-[#8FD0A8]/20 lg:block" />
      <div className="pointer-events-none absolute right-[-7rem] top-1/2 hidden h-[24rem] w-[24rem] -translate-y-1/2 rounded-full border border-[#8FD0A8]/10 lg:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
        <AnimatedContent
          distance={60}
          direction="vertical"
          duration={1.25}
          ease="power3.out"
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.1}
          delay={0}
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#8FD0A8]/25 bg-[#8FD0A8]/10 px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8FD0A8] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#8FD0A8]" />
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B9C1BC]">
              Ready for jobs
            </span>
          </div>
          <div className="mt-2 flex h-12 w-full max-w-72 items-center justify-center overflow-hidden rounded-lg border border-[#8FD0A8]/30 bg-[#1E2320] px-3 text-center text-base font-semibold text-[#8FD0A8] sm:w-72 sm:text-lg">
            <RotatingText
              texts={[
                "Front-end Developer",
                "Back-end Developer",
                "Full-stack Developer",
                "Software Engineer",
              ]}
              mainClassName="w-full justify-center font-semibold leading-none"
              staggerFrom="last"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-120%" }}
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden"
              rotationInterval={2200}
              splitBy="words"
              auto
              loop
            />
          </div>
        </AnimatedContent>

        <div className="max-w-4xl">
          <SplitText
            text="HELLO, I'M"
            className="mb-5 block text-sm font-semibold uppercase tracking-[0.45em] text-[#8FD0A8] sm:text-base"
            delay={50}
            duration={1.3}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="left"
            onLetterAnimationComplete={handleAnimationComplete}
          />

          <SplitText
            text="Dennis."
            className="block text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[#ecefec]"
            delay={50}
            duration={1.4}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="left"
            onLetterAnimationComplete={handleAnimationComplete}
          />

          <BlurText
            text="I’m a web developer who enjoys turning ideas into thoughtful, easy-to-use digital experiences. I build responsive interfaces and practical applications with a focus on clear design, reliable functionality, and maintainable code. From shaping a polished front end to connecting it with the systems behind it, I aim to create products that feel fast, intuitive, and genuinely useful to the people who use them."
            delay={50}
            animateBy="words"
            direction="top"
            textAlign="justify"
            onAnimationComplete={handleAnimationComplete}
            className="mt-6 block max-w-3xl text-base leading-relaxed text-[#B9C1BC] sm:text-lg"
          />
        </div>

        <FadeContent blur duration={1000} ease="power2.out" initialOpacity={0}>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="min-h-11 rounded-lg bg-[#8FD0A8] px-6 py-3 text-base font-semibold text-[#0E1F16] transition-colors hover:bg-[#A6DCBB]"
            >
              View My Projects
            </a>

            <a
              href="./cv/dennisResume.pdf"
              download
              className="min-h-11 rounded-lg border border-[#6B746E] px-6 py-3 text-base font-semibold text-[#ecefec] transition-colors hover:bg-[#1E2320]"
            >
              Download CV
            </a>
          </div>
        </FadeContent>

        <a
          href="#about"
          className="mt-14 flex w-fit items-center gap-3 text-xs uppercase tracking-[0.35em] text-[#929A95] transition-colors hover:text-[#8FD0A8]"
        >
          <span>Scroll</span>
          <span className="h-px w-12 bg-[#929A95]" />
        </a>
      </div>
    </section>
  );
}
