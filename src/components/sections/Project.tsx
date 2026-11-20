import React, { useEffect, useState } from "react";

import { projects, type Project } from "../../data/projects";

import CardSwap, { type CardSwapItem } from "../ui/CardSwap";
import ProjectModal from "../ui/ProjectModal";

import SectionBackground from "../ui/SectionBackground";

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsCompact(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const activeProject = projects[activeIndex] ?? projects[0];
  const cardItems: CardSwapItem[] = projects.map((project) => ({
    title: project.title,
    image: project.images[0],
    alt: project.title,
  }));

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden bg-black px-5 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionBackground>
        <div className="px-6 py-24">
          <div className="px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="relative mx-auto w-full max-w-7x">
              {/* Header */}
              <div className="mb-14 text-center">
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.4em] text-blue-400">
                  My Projects
                </p>

                <h2 className="text-4xl font-bold text-white md:text-5xl">
                  Featured{" "}
                  <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
                    Projects
                  </span>
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-neutral-400">
                  A collection of projects I have developed, including web
                  applications, information systems, e-commerce platforms, and
                  other software projects.
                </p>
              </div>

              {/* Projects */}
              <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(390px,0.95fr)] lg:gap-14">
                {/* Left content - follows CardSwap */}
                {activeProject && (
                  <div key={activeProject.id} className="min-w-0 lg:pr-4">
                    <div className="mb-5 flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-blue-300">
                        {activeProject.category}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-neutral-400">
                        {activeProject.year}
                      </span>
                    </div>

                    <h3 className="text-3xl font-bold leading-tight text-white md:text-4xl">
                      {activeProject.title}
                    </h3>

                    <p className="mt-5 max-w-xl text-base leading-7 text-neutral-400">
                      {activeProject.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeProject.technologies.slice(0, 6).map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-neutral-300"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="rounded-xl border border-blue-400/30 bg-blue-500/15 px-5 py-3 text-sm font-semibold text-blue-200 transition hover:border-blue-300/50 hover:bg-blue-500/25 hover:text-white"
                      >
                        View Details
                      </button>

                      {activeProject.demo && (
                        <a
                          href={activeProject.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-neutral-200 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                        >
                          Open Demo
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Card Swap */}
                <div className="relative mx-auto h-[330px] w-full max-w-[520px] sm:h-[400px] lg:h-[440px]">
                  <CardSwap
                    items={cardItems}
                    width={isCompact ? 300 : 420}
                    height={isCompact ? 220 : 300}
                    cardDistance={isCompact ? 28 : 42}
                    verticalDistance={isCompact ? 38 : 54}
                    depth={isCompact ? 52 : 72}
                    visibleCards={4}
                    delay={3500}
                    autoplay
                    pauseOnHover
                    draggable
                    onChange={setActiveIndex}
                    onCardClick={(index) => {
                      const project = projects[index];
                      if (project) setSelectedProject(project);
                    }}
                    className="mx-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionBackground>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
