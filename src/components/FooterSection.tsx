import React from 'react';
import { HERO_DATA } from '../data/portfolioData';
import { QRCodeSVG } from 'qrcode.react';
import { Mail, Phone, Copy, ArrowUpRight, ArrowUp, ExternalLink, Send } from 'lucide-react';

interface FooterSectionProps {
  onOpenContact: () => void;
  onShowToast: (msg: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenContact, onShowToast }) => {
  const handleCopyText = (value: string, label: string) => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(value);
      onShowToast(`Copied ${label}: ${value}`);
    } else {
      onShowToast(`${label}: ${value}`);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16 bg-[#141416]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/10 pb-12">
        {/* Left Column: Contact CTA */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-mono-code tracking-[0.25em] text-[#D97736] uppercase block">
            Contact
          </span>
          <h2
            id="contact-heading"
            className="font-editorial-serif text-4xl sm:text-5xl font-normal tracking-tight text-white leading-[1.05]"
          >
            Let&apos;s Build{' '}
            <span className="text-[#D97736] italic block sm:inline">Something Reliable</span>
          </h2>

          <p className="text-sm text-white/65 max-w-md leading-relaxed">
            Open to Software Development Engineer (SDE), Full-Stack, Frontend, and Backend roles as well as engineering internships.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${HERO_DATA.email}?subject=${encodeURIComponent('Software Engineering Opportunity')}`}
              className="px-5 py-3 bg-[#D97736] hover:bg-[#e38648] text-black text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 rounded-sm shadow-lg"
            >
              <Mail className="w-4 h-4" />
              <span>Email Directly</span>
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="px-5 py-3 bg-[#1A1A1E] hover:bg-white hover:text-black text-white border border-white/15 text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer rounded-sm"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </div>
        </div>

        {/* Center Column: GitHub QR Code */}
        <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-4 py-6 lg:py-0 border-y lg:border-y-0 lg:border-x border-white/10">
          <a
            href={HERO_DATA.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Open GitHub profile"
            className="p-3 bg-[#1A1A1E] border border-white/15 shadow-md hover:border-[#D97736] transition-colors rounded-sm"
          >
            <QRCodeSVG
              value={HERO_DATA.github}
              size={88}
              bgColor="#1A1A1E"
              fgColor="#F0F0F2"
              level="M"
            />
          </a>
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-white/60 text-center">
            Scan for GitHub Profile
          </span>
        </div>

        {/* Right Column: Verified Contact Details */}
        <div className="lg:col-span-4 space-y-3 lg:pl-4 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-2 p-3 bg-[#1A1A1E] border border-white/10 rounded-sm">
            <a
              href={`mailto:${HERO_DATA.email}`}
              className="flex items-center gap-3 text-white hover:text-[#D97736] transition-colors truncate"
            >
              <Mail className="w-4 h-4 text-[#D97736] shrink-0" />
              <span className="truncate font-mono-code text-xs">{HERO_DATA.email}</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopyText(HERO_DATA.email, 'email')}
              aria-label="Copy email address"
              title="Copy email address"
              className="p-1.5 text-white/50 hover:text-white hover:bg-white/5 rounded-sm cursor-pointer shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 p-3 bg-[#1A1A1E] border border-white/10 rounded-sm">
            <a
              href={`tel:${HERO_DATA.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 text-white hover:text-[#D97736] transition-colors truncate"
            >
              <Phone className="w-4 h-4 text-[#D97736] shrink-0" />
              <span className="truncate font-mono-code text-xs">{HERO_DATA.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopyText(HERO_DATA.phone, 'phone')}
              aria-label="Copy phone number"
              title="Copy phone number"
              className="p-1.5 text-white/50 hover:text-white hover:bg-white/5 rounded-sm cursor-pointer shrink-0"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href={HERO_DATA.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center justify-between gap-3 p-3 bg-[#1A1A1E] border border-white/10 rounded-sm text-white hover:border-[#D97736]/50 hover:text-[#D97736] transition-colors"
          >
            <span className="font-semibold">LinkedIn</span>
            <span className="flex items-center gap-1.5 text-xs font-mono-code text-white/60">
              <span>arjun-balaji-s</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={HERO_DATA.github}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center justify-between gap-3 p-3 bg-[#1A1A1E] border border-white/10 rounded-sm text-white hover:border-[#D97736]/50 hover:text-[#D97736] transition-colors"
          >
            <span className="font-semibold">GitHub</span>
            <span className="flex items-center gap-1.5 text-xs font-mono-code text-white/60">
              <span>Arjunbalaji123</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-code uppercase tracking-wider text-white/45">
        <div>
          © {CURRENT_YEAR} {HERO_DATA.name} · {HERO_DATA.institution}
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hover:text-[#D97736] transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
