import React, { useRef, useState } from 'react';
import { X, Send, Mail, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { HERO_DATA } from '../data/portfolioData';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);
  useModalFocusTrap(isOpen, modalRef);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const mailtoUrl = `mailto:${HERO_DATA.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${HERO_DATA.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Inquiry from ${formData.name}`,
          _template: 'table',
        }),
      });

      const data = (await res.json()) as { success?: string | boolean };

      if (res.ok && data.success !== 'false' && data.success !== false) {
        setSubmitted(true);
        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReducedMotion) {
          confetti({
            particleCount: 90,
            spread: 65,
            origin: { y: 0.6 },
            colors: ['#D97736', '#FFFFFF', '#1A1A1E'],
          });
        }
        onShowToast(`Message sent to ${HERO_DATA.email}`);
      } else {
        window.location.href = mailtoUrl;
        setSubmitted(true);
        onShowToast(`Opened email draft to ${HERO_DATA.email}`);
      }
    } catch {
      window.location.href = mailtoUrl;
      setSubmitted(true);
      onShowToast(`Opened email draft to ${HERO_DATA.email}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', message: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl bg-[#141416] text-[#F0F0F2] border border-white/15 shadow-2xl p-6 md:p-8 rounded-sm"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-6 right-6 p-2 bg-[#1A1A1E] text-white hover:bg-[#D97736] hover:text-black transition-colors cursor-pointer border border-white/10 rounded-sm"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#D97736] mb-2">
                  <Mail className="w-4 h-4" />
                  <span>Direct Contact</span>
                </div>

                <h2
                  id="contact-modal-title"
                  className="font-editorial-serif text-3xl sm:text-4xl font-normal tracking-tight mb-2 text-white"
                >
                  Get In Touch
                </h2>
                <p className="text-xs text-white/60 mb-6">
                  Messages go directly to{' '}
                  <a href={`mailto:${HERO_DATA.email}`} className="text-[#D97736] underline">
                    {HERO_DATA.email}
                  </a>
                  .
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Recruiter or Hiring Manager Name"
                      className="w-full px-4 py-3 bg-[#1A1A1E] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D97736] rounded-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 bg-[#1A1A1E] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D97736] rounded-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Role details, project inquiry, or interview scheduling..."
                      className="w-full px-4 py-3 bg-[#1A1A1E] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D97736] rounded-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#D97736] text-black text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#e38648] transition-colors cursor-pointer disabled:opacity-50 rounded-sm shadow-lg"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-[#D97736] mx-auto" />
                <h3 className="font-editorial-serif text-3xl font-normal text-white">
                  Thank you, {formData.name}
                </h3>
                <p className="text-sm text-white/70 max-w-sm mx-auto">
                  Your message has been directed to <strong>{HERO_DATA.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-[#D97736] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#e38648] transition-colors cursor-pointer rounded-sm"
                >
                  Close Window
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
