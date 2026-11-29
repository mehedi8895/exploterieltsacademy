import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={siteConfig.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Explotar IELTS Academy on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:scale-105 hover:bg-[#1ebe5d] focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={27} fill="currentColor" strokeWidth={1.5} />
      <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-brand-navy px-3 py-2 text-xs font-semibold text-white shadow-lg sm:block">Chat with us</span>
    </a>
  );
}
