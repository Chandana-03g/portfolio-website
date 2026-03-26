"use client";

import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import { HiSun, HiMoon, HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isScroll, setIsScroll] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  /* ---------------- THEME ---------------- */

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);

    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  /* ---------------- NAV ITEMS ---------------- */

  const navItems = [
    { id: "top", label: "Home" },
    { id: "about", label: "About" },
    { id: "myprojects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
  ];

  /* ---------------- MENU CONTROL ---------------- */

  const openMenu = () => {
    setIsMenuOpen(true);
   document.documentElement.style.overflow = "hidden";
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
document.documentElement.style.overflow = "auto";
  };

  /* ---------------- SCROLL EFFECT ---------------- */

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ---------------- ACTIVE SECTION ---------------- */

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  /* ---------------- UI ---------------- */

  return (
    <>
      {/* NAVBAR */}
   <nav className="fixed top-4 left-0 w-full z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div
      className={`
        w-full h-14 sm:h-16
        rounded-2xl
        flex items-center justify-between px-3 sm:px-4
        border border-[var(--navbar-border)]
        transition-all duration-300
        ${
          isScroll
            ? "bg-[color:var(--bg-navbar)]/80 backdrop-blur-lg shadow-[var(--shadow)]"
            : "bg-[var(--bg-navbar)]"
        }
      `}
    >
          {/* LOGO */}
          <a href="#top" className="flex items-center h-full">
            <div className="scale-[0.70] md:scale-[0.65] origin-left">
              <Logo />
            </div>
          </a>

          {/* DESKTOP MENU */}
         <ul className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[var(--nav-text)]">
            {navItems.map((item) => (
              <li key={item.id} className="relative group">
                <a
                  href={`#${item.id}`}
                  className={`transition-colors duration-300 ${
                    activeSection === item.id
                      ? "text-[var(--accent)]"
                      : "hover:text-[var(--accent)]"
                  }`}
                >
                  {item.label}
                </a>

                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-[var(--accent)] transition-all duration-300 ${
                    activeSection === item.id
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </li>
            ))}

<li>
  <a
    href="#contact"
    className="
      px-5 py-2 rounded-xl
      text-[13px] font-medium
      bg-[var(--accent)]
      text-[var(--btn-text)]
      border border-[var(--btn-border)]
      transition-all duration-300
      hover:opacity-90 hover:-translate-y-[1px]
      shadow-[var(--btn-glow)]
    "
  >
    Let’s Talk →
  </a>
</li>

            {/* THEME TOGGLE */}
            <li>
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center hover:scale-110 transition-transform duration-300"
                aria-label="Toggle Theme"
              >
                {isDark ? (
                  <HiSun className="w-6 h-6 text-yellow-400" />
                ) : (
                  <HiMoon className="w-6 h-6 text-black" />
                )}
              </button>
            </li>
          </ul>

          {/* MOBILE RIGHT SIDE */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center hover:scale-110 transition-transform duration-300"
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <HiSun className="w-6 h-6 text-yellow-400" />
              ) : (
                <HiMoon className="w-6 h-6 text-black" />
              )}
            </button>

            <button
              onClick={openMenu}
              aria-label="Open Menu"
              className="flex items-center justify-center"
            >
              <HiMenu className="w-6 h-6 text-[var(--nav-text)]" />
            </button>
          </div>
        </div>
        </div>
      </nav>

      {/* BACKDROP */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={closeMenu}
        />
      )}

      {/* MOBILE DRAWER */}
      <div
        className={`fixed top-0 right-0 h-screen w-[85%] max-w-sm
          bg-[var(--bg-navbar)]
          border-l border-[var(--navbar-border)]
          shadow-[var(--shadow)]
          z-50 transform transition-transform duration-500
          ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-8 flex flex-col gap-8 text-lg font-medium relative text-[var(--nav-text)]">
          <button
            onClick={closeMenu}
            className="absolute right-6 top-6 flex items-center justify-center"
          >
            <HiX className="w-6 h-6 text-[var(--nav-text)]" />
          </button>

          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              className={`pb-1 transition-colors duration-300 ${
                activeSection === item.id
                  ? "text-[var(--accent)] border-b-2 border-[var(--accent)]"
                  : "hover:text-[var(--accent)]"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
  href="#contact"
  onClick={closeMenu}
  className="
    mt-4 text-center
    px-5 py-3 rounded-xl
    bg-[var(--accent)]
    text-[var(--btn-text)]
    border border-[var(--btn-border)]
    shadow-[var(--btn-glow)]
    transition-all duration-300
  "
>
  Let’s Talk →
</a>

        </div>
      </div>
    </>
  );
};

export default Navbar;
