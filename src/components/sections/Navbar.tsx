"use client";

import { useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarButton,
} from "../ui/ResizableNav";

const NavbarSection = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    {
      name: "Home",
      link: "#home",
    },
    {
      name: "About",
      link: "#about",
    },
    {
      name: "Experience",
      link: "#experience",
    },
    {
      name: "Certificates",
      link: "#certificates",
    },
    {
      name: "Projects",
      link: "#projects",
    },
    {
      name: "Skills",
      link: "#skills",
    },
    {
      name: "Contact",
      link: "#contact",
    },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string,
  ) => {
    e.preventDefault();

    const element = document.querySelector(target);

    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <Navbar className="fixed top-0 z-[9999]">
      {/* DESKTOP */}
      <NavBody>
        {/* Logo */}
        <a
          href="#home"
          className="relative z-20 mr-2 flex items-center gap-2 px-2 py-1 lg:mr-8"
        >
          <span className="text-xl font-bold text-white">
            Dennis<span className="text-blue-400">.</span>
          </span>
        </a>

        {/* Navigation */}
        <NavItems items={navItems} onItemClick={handleNavClick} />

        {/* Button */}
        <NavbarButton
          href="#contact"
          variant="gradient"
          className="relative z-20 ml-2 bg-[#8FD0A8] text-[#0E1F16] hover:bg-[#A6DCBB] lg:ml-8"
        >
          Hire Me
        </NavbarButton>
      </NavBody>

      {/* MOBILE */}
      <MobileNav>
        <MobileNavHeader className="justify-end">
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          className="border border-white/10 bg-black/95 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl"
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full rounded-lg px-4 py-3 text-neutral-300 transition hover:bg-blue-500/10 hover:text-blue-300"
            >
              {item.name}
            </a>
          ))}

          <NavbarButton
            href="#contact"
            variant="gradient"
            className="w-full bg-[#8FD0A8] text-[#0E1F16] hover:bg-[#A6DCBB]"
          >
            Hire Me
          </NavbarButton>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
};

export default NavbarSection;
