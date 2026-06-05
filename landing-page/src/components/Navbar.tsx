"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";

const navItems = [
  { label: "功能特性", href: "#features" },
  { label: "AI 工作台", href: "#workspace" },
  { label: "上传", href: "#upload" },
  { label: "关于", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/70 dark:bg-surface-950/70 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.06] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center gap-2.5 group"
            whileHover={{ scale: 1.02 }}
          >
            {/* Refined Medleans logo - medical cross + AI circuit */}
            <svg className="w-9 h-9" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer ring - AI circuit */}
              <circle cx="18" cy="18" r="16" stroke="currentColor" className="text-primary-400" strokeWidth="1" opacity="0.3" fill="none" />
              {/* Medical cross core */}
              <rect x="14.5" y="7" width="7" height="22" rx="2" className="fill-primary-500" />
              <rect x="7" y="14.5" width="22" height="7" rx="2" className="fill-primary-500" />
              {/* Inner AI glow dot */}
              <circle cx="18" cy="18" r="4" className="fill-white dark:fill-surface-950" />
              {/* Circuit trace lines */}
              <line x1="18" y1="4" x2="18" y2="7" className="stroke-accent-400" strokeWidth="1" opacity="0.5" />
              <line x1="18" y1="29" x2="18" y2="32" className="stroke-accent-400" strokeWidth="1" opacity="0.5" />
              <line x1="32" y1="18" x2="29" y2="18" className="stroke-accent-400" strokeWidth="1" opacity="0.5" />
              <line x1="4" y1="18" x2="7" y2="18" className="stroke-accent-400" strokeWidth="1" opacity="0.5" />
              {/* AI particle dots */}
              <circle cx="28" cy="28" r="1.5" className="fill-accent-400" opacity="0.6" />
              <circle cx="8" cy="28" r="1.5" className="fill-accent-400" opacity="0.4" />
              <circle cx="28" cy="8" r="1.5" className="fill-accent-400" opacity="0.4" />
              <circle cx="8" cy="8" r="1.5" className="fill-accent-400" opacity="0.6" />
              {/* Minimal circuitry */}
              <path d="M8 8 L14 14" stroke="currentColor" className="text-accent-400" strokeWidth="0.5" opacity="0.2" />
              <path d="M28 8 L22 14" stroke="currentColor" className="text-accent-400" strokeWidth="0.5" opacity="0.2" />
              <path d="M8 28 L14 22" stroke="currentColor" className="text-accent-400" strokeWidth="0.5" opacity="0.2" />
              <path d="M28 28 L22 22" stroke="currentColor" className="text-accent-400" strokeWidth="0.5" opacity="0.2" />
            </svg>
            <span className="font-display text-xl font-bold tracking-tight">
              <span className="text-surface-900 dark:text-white">Med</span>
              <span className="text-primary-500">leans</span>
            </span>
          </motion.a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-surface-500 dark:text-white/40 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {item.label}
              </a>
            ))}

            {/* Theme toggle */}
            {mounted && (
              <motion.button
                onClick={toggleTheme}
                className="relative w-9 h-9 rounded-xl glass flex items-center justify-center hover:bg-white/80 dark:hover:bg-white/[0.08] transition-all group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title={theme === "dark" ? "切换到亮色模式" : "切换到暗色模式"}
              >
                {/* Sun */}
                <svg
                  className={`w-4 h-4 absolute transition-all duration-300 ${
                    theme === "dark" ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"
                  } text-surface-500 dark:text-white/40 group-hover:text-amber-500`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
                {/* Moon */}
                <svg
                  className={`w-4 h-4 absolute transition-all duration-300 ${
                    theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"
                  } text-surface-500 dark:text-white/40 group-hover:text-primary-400`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              </motion.button>
            )}

            <motion.a
              href="#upload"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium transition-all shadow-glow hover:shadow-glow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
              开始诊断
            </motion.a>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex items-center gap-3 md:hidden">
            {mounted && (
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl glass flex items-center justify-center"
                title={theme === "dark" ? "切换到亮色模式" : "切换到暗色模式"}
              >
                <svg
                  className={`w-4 h-4 transition-all duration-300 ${
                    theme === "dark" ? "opacity-100" : "opacity-0"
                  } absolute text-white/40`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
                <svg
                  className={`w-4 h-4 transition-all duration-300 ${
                    theme === "light" ? "opacity-100" : "opacity-0"
                  } absolute text-surface-500`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              </button>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-9 h-9 rounded-xl glass flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-surface-500 dark:text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-1 border-t border-black/[0.06] dark:border-white/[0.06]">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2.5 rounded-xl text-sm font-medium text-surface-500 dark:text-white/40 hover:bg-white/80 dark:hover:bg-white/[0.06] hover:text-primary-600 dark:hover:text-primary-300 transition-all"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#upload"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-white bg-primary-500 mt-4 text-center"
                >
                  开始诊断
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}