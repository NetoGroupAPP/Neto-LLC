"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/company";
import { Brand } from "@/components/ui/Brand";
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );
    navigation.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 801px)");
    const closeOnDesktop = () => {
      if (desktop.matches) {
        setOpen(false);
        document
          .querySelector<HTMLElement>(".desktop-nav a")
          ?.focus({ preventScroll: true });
      }
    };
    desktop.addEventListener("change", closeOnDesktop);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const links = panel.current?.querySelectorAll<HTMLElement>("a,button");
    links?.[0]?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (e.key === "Tab" && links?.length) {
        const first = links[0],
          last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  const href = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);
  return (
    <>
      <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
        <Link href="/" className="brand-link">
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((n) => (
            <Link
              key={n.id}
              href={href(n.id)}
              className={pathname === "/" && active === n.id ? "active" : ""}
              aria-current={
                pathname === "/" && active === n.id ? "location" : undefined
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href={href("contact")} className="nav-cta">
          Let&apos;s Connect <ArrowUpRight size={15} />
        </Link>
        <noscript>
          <a className="menu-directory" href="#site-navigation">
            Menu
          </a>
        </noscript>
        <button
          className="menu-toggle"
          ref={toggle}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      {open && (
        <div
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          ref={panel}
        >
          <button
            className="menu-close"
            onClick={() => {
              setOpen(false);
              toggle.current?.focus();
            }}
            aria-label="Close menu"
          >
            <X />
          </button>
          <p className="eyebrow">EXPLORE OUR UNIVERSE</p>
          <nav aria-label="Mobile navigation">
            {navigation.map((n, i) => (
              <Link key={n.id} href={href(n.id)} onClick={() => setOpen(false)}>
                <span>0{i + 1}</span>
                {n.label}
                <ArrowUpRight size={24} />
              </Link>
            ))}
          </nav>
          <p className="muted">One vision. Infinite possibilities.</p>
        </div>
      )}
    </>
  );
}
