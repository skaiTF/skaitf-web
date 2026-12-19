"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DeerMark } from "./Deer";

// Links with an `id` jump to a section on the home page; the others are separate pages.
const links: { label: string; href: string; id?: string }[] = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Stats", href: "/#stats", id: "stats" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const pathname = usePathname();

  // Highlight the link for whichever section crosses the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const { id } of links) {
      const el = id && document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  // Section links are active only on the home page; page links when on that page.
  const isActive = (link: (typeof links)[number]) =>
    link.id ? pathname === "/" && active === link.id : pathname.startsWith(link.href);

  return (
    // Header lives in the root layout, outside the page's MotionConfig, so it needs its own
    <MotionConfig reducedMotion="user">
    <motion.header
      className="hud-bar fixed inset-x-0 top-0 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Padding outside the max-width container, same as Section, so the logo lines up with the headings */}
      <div className="px-6">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-5xl items-center justify-between">
        <Link href="/#" className="flex items-center gap-3 text-lg font-bold text-white">
          {/* -ml-1 cancels the icon's built-in left padding so its edge lines up with the hero text */}
          <DeerMark size={26} className="-ml-1 text-accent" />
          skaiTF
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => {
            const linkActive = isActive(link);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative py-1 text-sm transition-colors duration-200 hover:text-accent ${
                    linkActive ? "text-white" : "text-zinc-400"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-accent transition-transform duration-300 origin-left ${
                      linkActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="text-zinc-400 transition-colors hover:text-accent md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="flex flex-col gap-1 overflow-hidden border-t border-white/10 px-6 py-3 md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block border-l-2 py-2 pl-3 text-sm transition-colors hover:text-accent ${
                    isActive(link) ? "border-accent text-white" : "border-transparent text-zinc-400"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
    </MotionConfig>
  );
}
