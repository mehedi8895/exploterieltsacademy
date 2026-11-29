import Link from "next/link";
import {
  Facebook, Instagram, Youtube, Send, MessageCircle, Mail, Phone, MapPin,
  ArrowUpRight, BookOpen, FileText, Info, Trophy, Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const socialLinks = [
  { label: "Facebook", href: siteConfig.socials.facebook, Icon: Facebook },
  { label: "Instagram", href: siteConfig.socials.instagram, Icon: Instagram },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: Youtube },
  { label: "Telegram", href: siteConfig.socials.telegram, Icon: Send },
  { label: "WhatsApp Channel", href: siteConfig.socials.whatsappChannel, Icon: MessageCircle },
];

const courseLinks = [
  { label: "IELTS Academic", href: "/courses" },
  { label: "IELTS General Training", href: "/courses" },
  { label: "IELTS Foundation", href: "/courses" },
  { label: "Free Reading Resources", href: "/resources/reading" },
  { label: "Free Listening Resources", href: "/resources/listening" },
];

const quickLinks = [
  { label: "Home", href: "/", Icon: null },
  { label: "About Us", href: "/about", Icon: Info },
  { label: "Success Stories", href: "/success-stories", Icon: Trophy },
  { label: "IELTS Tools", href: "/tools", Icon: Wrench },
  { label: "Contact", href: "/contact", Icon: FileText },
];

export function SiteFooter() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 lg:px-8 lg:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-lg font-bold text-brand-navy">E<span className="text-brand-orange">.</span></span>
              <span className="text-lg font-bold">Explotar IELTS Academy</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
              Build your confidence, strengthen your English, and prepare for your IELTS journey with Explotar IELTS Academy.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/75 transition hover:border-brand-orange hover:bg-brand-orange hover:text-white">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold">Courses & Resources</h2>
            <span className="mt-3 block h-1 w-10 rounded-full bg-brand-orange" />
            <ul className="mt-5 space-y-3">
              {courseLinks.map((item) => <li key={item.href + item.label}><Link href={item.href} className="text-sm text-white/65 transition hover:pl-1 hover:text-brand-orange">{item.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold">Quick Links</h2>
            <span className="mt-3 block h-1 w-10 rounded-full bg-brand-orange" />
            <ul className="mt-5 space-y-3">
              {quickLinks.map((item) => <li key={item.href}><Link href={item.href} className="text-sm text-white/65 transition hover:pl-1 hover:text-brand-orange">{item.label}</Link></li>)}
              <li><Link href="/privacy-policy" className="text-sm text-white/65 transition hover:text-brand-orange">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-white/65 transition hover:text-brand-orange">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-bold">Get in Touch</h2>
            <span className="mt-3 block h-1 w-10 rounded-full bg-brand-orange" />
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li><a href={siteConfig.contact.phoneHref} className="flex items-start gap-3 transition hover:text-brand-orange"><Phone size={17} className="mt-0.5 shrink-0 text-brand-orange" /><span>{siteConfig.contact.phone}</span></a></li>
              <li><a href={`mailto:${siteConfig.contact.email}`} className="flex items-start gap-3 transition hover:text-brand-orange"><Mail size={17} className="mt-0.5 shrink-0 text-brand-orange" /><span className="break-all">{siteConfig.contact.email}</span></a></li>
              <li><span className="flex items-start gap-3"><MapPin size={17} className="mt-0.5 shrink-0 text-brand-orange" /><span>{siteConfig.address.full}</span></span></li>
            </ul>
            <a href={siteConfig.address.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold transition hover:border-brand-orange hover:bg-brand-orange">
              <MapPin size={16} /> View on Google Maps <ArrowUpRight size={15} />
            </a>
            <a href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-orange transition hover:text-white">
              <MessageCircle size={17} /> Chat with us on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-center text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Learn · Prepare · Succeed</p>
        </div>
      </div>
    </footer>
  );
}
