"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants";
import { images, imageUrl } from "@/lib/images";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-luxury-white/95 backdrop-blur-xl shadow-sm border-b border-soft-gray-dark/30"
          : "bg-transparent"
      )}
    >
      <div className="container-premium">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="relative z-50 flex items-center gap-3">
            <Image
              src={imageUrl(images.logo, 300)}
              alt={SITE.name}
              width={180}
              height={48}
              className="h-10 w-auto object-contain md:h-12"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors hover:text-champagne-gold",
                  scrolled ? "text-deep-navy" : "text-luxury-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={SITE.phoneHref}
              className={cn(
                "flex items-center gap-2 text-sm font-semibold transition-colors hover:text-champagne-gold",
                scrolled ? "text-deep-navy" : "text-luxury-white"
              )}
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <Button href="#contact" size="sm">
              Free Consultation
            </Button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={cn(
              "relative z-50 lg:hidden p-2 rounded-lg transition-colors",
              scrolled || menuOpen ? "text-deep-navy" : "text-luxury-white"
            )}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-luxury-white transition-all duration-500 lg:hidden",
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        )}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-3xl font-medium text-deep-navy hover:text-champagne-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Button href="#contact" onClick={() => setMenuOpen(false)}>
            Book Free Consultation
          </Button>
          <a href={SITE.phoneHref} className="flex items-center gap-2 text-lg font-semibold text-champagne-gold">
            <Phone className="h-5 w-5" />
            {SITE.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
