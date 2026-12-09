"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { nav } from "@/lib/routes";
import { site, telHref } from "@/lib/site";
import { isActive } from "./NavLinks";
import { buttonClass } from "./Button";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const btnRef = useRef<HTMLButtonElement>(null);

  // Close when the route changes (covers back/forward too). Adjusting state during render, not in an effect.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const item = (path: string, label: string, sub = false) => {
    const active = sub ? pathname === path : isActive(pathname, path);
    return (
      <li key={`${path}-${sub}`}>
        <Link
          href={path}
          aria-current={pathname === path ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`flex items-center justify-between ${sub ? "py-2.5 pl-4 text-[0.95rem]" : "py-3.5 font-heading text-lg"} ${active ? "text-gold-deep" : "text-charcoal"}`}
        >
          {label}
        </Link>
      </li>
    );
  };

  return (
    <div className="lg:hidden">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-line text-charcoal"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
      </button>

      <div id="mobile-nav" hidden={!open} className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-line bg-cream">
        <nav aria-label="Mobile" className="container-site py-4">
          <ul className="divide-y divide-line">
            <li>
              <ul className="pb-2">
                {item(nav.kitchen.path, nav.kitchen.label)}
                {nav.kitchen.children.slice(1).map((c) => item(c.path, c.label, true))}
              </ul>
            </li>
            {nav.items.map((i) => item(i.path, i.label))}
            {item("/service-areas", "Service Areas")}
          </ul>
          <div className="mt-6 grid gap-3 pb-24">
            <a href={telHref} className={buttonClass("gold")}>
              <Phone aria-hidden className="h-4 w-4" strokeWidth={2} /> Call {site.phone}
            </a>
            <Link href="/contact#estimate" onClick={() => setOpen(false)} className={buttonClass("outline")}>
              Get a Free Estimate
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
