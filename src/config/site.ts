export const siteConfig = {
  name: "Explotar IELTS Academy",
  shortName: "Explotar",
  description:
    "Explotar IELTS Academy — IELTS coaching and preparation in Sreemangal, Moulvibazar, Bangladesh.",

  address: {
    full: "ইলিয়াস কমপ্লেক্স (৩য় তলা), গুহ রোড, শ্রীমঙ্গল, মৌলভীবাজার",
    mapUrl: "https://maps.app.goo.gl/mAfD8ZpsYaYVr47w6",
  },

  contact: {
    phone: "01782-064876",
    phoneHref: "tel:+8801782064876",
    whatsapp: "https://wa.me/8801782064876",
    email: "explotar1@gmail.com",
  },

  socials: {
    facebook: "https://www.facebook.com/Explotar23",
    facebookGroup: "https://www.facebook.com/share/g/1CFgZrXVkc/",
    youtube: "https://www.youtube.com/@explotarieltsacademy",
    instagram: "https://www.instagram.com/explotar23/",
    threads: "https://www.threads.com/@explotar23",
    tiktok: "https://www.tiktok.com/@explotar23",
    telegram: "https://t.me/explotar023",
    whatsappChannel:
      "https://whatsapp.com/channel/0029VbBwCUAHVvTc452fww0B",
  },

  brand: {
    primary: "#102A43",
    secondary: "#1D5D8F",
    accent: "#F28C28",
  },

  locale: {
    default: "bn",
    supported: ["bn", "en"],
  },
} as const;

export type SiteConfig = typeof siteConfig;
