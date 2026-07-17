import Link from "next/link";
import Image from "next/image";
import { Instagram, Youtube, MessageCircle, Music2 } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site-config";

const socialIcons = [
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
  { icon: MessageCircle, href: siteConfig.social.whatsapp, label: "WhatsApp" },
  { icon: Music2, href: siteConfig.social.tiktok, label: "TikTok" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-base-border bg-charcoal">
      <div className="container-page py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/#home" className="flex items-center gap-3">
              <Image
                src={siteConfig.logo}
                alt={`${siteConfig.name} logo`}
                width={44}
                height={44}
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-xl text-ink">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-ink-secondary leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="eyebrow mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-secondary transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow us */}
          <div>
            <h3 className="eyebrow mb-5">Follow Us</h3>
            <div className="flex gap-3">
              {socialIcons.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-base-border text-ink-secondary transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-ink-secondary">
              {siteConfig.email}
            </p>
            <p className="text-sm text-ink-secondary">{siteConfig.address}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-base-border pt-8 md:flex-row">
          <p className="text-xs text-ink-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink-muted italic font-display">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
