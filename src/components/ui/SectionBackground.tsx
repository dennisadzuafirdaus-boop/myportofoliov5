import React from "react";
import Particles from "./Particles";

interface SectionBackgroundProps {
  children: React.ReactNode;
  className?: string;
  hideBackgroundOnMobile?: boolean;
}

const SectionBackground: React.FC<SectionBackgroundProps> = ({
  children,
  className = "",
  hideBackgroundOnMobile = false,
}) => {
  const backgroundVisibility = hideBackgroundOnMobile ? "hidden sm:block" : "";

  return (
    <section
      className={`relative isolate overflow-hidden bg-black ${className}`}
    >
      {/* Particles Background */}
      <div
        className={`pointer-events-none absolute inset-0 -z-10 ${backgroundVisibility}`}
      >
        <Particles
          particleColors={["#8FD0A8", "#4F8A6A", "#ecefec"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      {/* Keep particle contrast against section content. */}
      <div
        className={`pointer-events-none absolute inset-0 -z-[5] bg-black/10 ${backgroundVisibility}`}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
};

export default SectionBackground;
