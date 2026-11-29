"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Facebook, Instagram, Youtube, Menu, X, ChevronDown, Phone, Mail, MapPin,
  BookOpen, Wrench, Trophy, Info, MessageCircle, Send, Music2, AtSign,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const socialLinks = [
  { label: "Facebook", href: siteConfig.socials.facebook, Icon: Facebook },
  { label: "Instagram", href: siteConfig.socials.instagram, Icon: Instagram },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: Youtube },
  { label: "Telegram", href: siteConfig.socials.telegram, Icon: Send },
];

const navLinks = [
  { label: "Home", href: "/", Icon: null },
  { label: "Courses", href: "/courses", Icon: BookOpen },
  { label: "Tools", href: "/tools", Icon: Wrench },
  { label: "Success Stories", href: "/success-stories", Icon: Trophy },
  { label: "About", href: "/about", Icon: Info },
  { label: "Contact", href: "/contact", Icon: MessageCircle },
];

const resources = [
  { label: "Reading", href: "/resources/reading" },
  { label: "Listening", href: "/resources/listening" },
  { label: "Writing", href: "/resources/writing" },
  { label: "Speaking", href: "/resources/speaking" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => {
    setMobileOpen(false);
    setMobileResourcesOpen(false);
  };

  return (
    <header className="relative z-50 w-full">
      <div className="hidden bg-brand-navy text-white md:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 text-xs lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={siteConfig.contact.phoneHref} className="inline-flex items-center gap-2 transition hover:text-brand-orange">
              <Phone size={14} /> {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-2 transition hover:text-brand-orange">
              <Mail size={14} /> {siteConfig.contact.email}
            </a>
            <span className="inline-flex items-center gap-2 text-white/80">
              <MapPin size={14} /> {siteConfig.address.full}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-white/80 transition hover:text-brand-orange">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="sticky top-0 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
          <Link href="/" onClick={closeMenu} className="group flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-lg font-bold text-white shadow-md shadow-brand-navy/15">
              E<span className="text-brand-orange">.</span>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-bold leading-tight text-brand-navy sm:text-lg">Explotar IELTS Academy</span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-muted">Learn · Prepare · Succeed</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
            {navLinks.slice(0, 2).map(({ label, href }) => (
              <Link key={href} href={href} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive(href) ? "bg-brand-light text-brand-navy" : "text-slate-600 hover:bg-slate-50 hover:text-brand-navy"}`}>
                {label}
              </Link>
            ))}
            <div className="group relative">
              <button type="button" className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${pathname.startsWith("/resources") ? "bg-brand-light text-brand-navy" : "text-slate-600 hover:bg-slate-50 hover:text-brand-navy"}`}>
                Free Resources <ChevronDown size={15} className="transition group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {resources.map((item) => (
                  <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-brand-light hover:text-brand-navy">{item.label}</Link>
                ))}
              </div>
            </div>
            {navLinks.slice(2).map(({ label, href }) => (
              <Link key={href} href={href} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive(href) ? "bg-brand-light text-brand-navy" : "text-slate-600 hover:bg-slate-50 hover:text-brand-navy"}`}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden xl:block">
            <a href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-orange/20 transition hover:-translate-y-0.5 hover:brightness-95">
              <MessageCircle size={17} /> ভর্তি হোন
            </a>
          </div>

          <button type="button" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-brand-navy transition hover:bg-brand-light xl:hidden">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-100 bg-white px-5 pb-5 pt-3 shadow-xl xl:hidden">
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col">
              {navLinks.slice(0, 2).map(({ label, href }) => (
                <Link key={href} href={href} onClick={closeMenu} className={`rounded-lg px-3 py-3 text-sm font-semibold ${isActive(href) ? "bg-brand-light text-brand-navy" : "text-slate-700"}`}>{label}</Link>
              ))}
              <div className="rounded-lg">
                <button type="button" onClick={() => setMobileResourcesOpen((open) => !open)} aria-expanded={mobileResourcesOpen} className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-700">
                  Free Resources <ChevronDown size={17} className={`transition ${mobileResourcesOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileResourcesOpen && (
                  <div className="ml-4 border-l-2 border-brand-orange/30 py-1 pl-3">
                    {resources.map((item) => <Link key={item.href} href={item.href} onClick={closeMenu} className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-brand-light hover:text-brand-navy">{item.label}</Link>)}
                  </div>
                )}
              </div>
              {navLinks.slice(2).map(({ label, href }) => (
                <Link key={href} href={href} onClick={closeMenu} className={`rounded-lg px-3 py-3 text-sm font-semibold ${isActive(href) ? "bg-brand-light text-brand-navy" : "text-slate-700"}`}>{label}</Link>
              ))}
              <a href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-4 py-3 font-bold text-white">
                <MessageCircle size={18} /> ভর্তি হোন
              </a>
              <div className="mt-4 flex items-center justify-center gap-5 border-t border-slate-100 pt-4">
                {socialLinks.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-slate-500 hover:text-brand-orange"><Icon size={19} /></a>)}
              </div>
              <div className="mt-4 space-y-2 text-xs text-slate-500">
                <a href={siteConfig.contact.phoneHref} className="flex items-center gap-2"><Phone size={14} /> {siteConfig.contact.phone}</a>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2"><Mail size={14} /> {siteConfig.contact.email}</a>
                <p className="flex items-start gap-2"><MapPin size={14} className="mt-0.5 shrink-0" /> {siteConfig.address.full}</p>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
