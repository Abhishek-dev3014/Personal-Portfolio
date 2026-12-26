"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container } from "./container";
import { navigation, siteConfig } from "@/data/site";

function applyTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Keep the theme active for this visit if storage is unavailable.
  }
}

export function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyTheme();
    return;
  }
  const { x, y, width, height } = event.currentTarget.getBoundingClientRect();
  document.documentElement.style.setProperty("--origin", `${x + width / 2}px ${y + height / 2}px`);
  document.startViewTransition(applyTheme);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [open]);

  const links = navigation.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
      onClick={() => setOpen(false)}>
      {label}
    </Link>
  ));

  return (
    <header className="site-header" ref={header}>
      <Container className="navbar">
        <Link className="wordmark" href="/" aria-label={`AS — ${siteConfig.name} home`} onClick={() => setOpen(false)}>
          AS<span className="period" />
        </Link>
        <nav className="desktop-nav" aria-label="Main">{links}</nav>
        <div className="nav-actions">
          <button className="icon-button theme-toggle" onClick={toggleTheme}>
            <Moon className="light-only" size={20} />
            <span className="light-only sr-only">Switch to dark mode</span>
            <Sun className="dark-only" size={21} />
            <span className="dark-only sr-only">Switch to light mode</span>
          </button>
          <Link href="/contact" className="button primary talk" onClick={() => setOpen(false)}
            aria-current={pathname === "/contact" ? "page" : undefined}>
            Let’s talk <ArrowUpRight size={18} />
          </Link>
          <button className="icon-button menu-toggle" ref={menuButton}
            aria-controls="mobile-nav" aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav data-lenis-prevent="" className="mobile-nav" id="mobile-nav" aria-label="Mobile" hidden={!open}>
          {links}
          <Link href="/contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={19} /></Link>
          <a href={siteConfig.resumeHref} download onClick={() => setOpen(false)}>Resume <Download size={19} /></a>
        </nav>
      </Container>
      <span aria-hidden="true" className="scroll-progress" />
    </header>
  );
}
