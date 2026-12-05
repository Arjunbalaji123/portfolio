import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Keyboard } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useModalFocusTrap(isOpen, modalRef);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shortcuts-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-md bg-[#141416] border border-white/15 p-6 rounded-sm shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Keyboard className="w-4 h-4 text-[#D97736]" />
                <h2 id="shortcuts-modal-title" className="text-sm font-bold uppercase tracking-wider text-white">
                  Keyboard Shortcuts
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shortcuts dialog"
                className="p-1.5 bg-[#1A1A1E] border border-white/10 text-white hover:bg-[#D97736] hover:text-black rounded-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-1.5 border-b border-white/5"
                >
                  <span className="text-white/75">Jump to {item.label}</span>
                  <kbd className="px-2 py-0.5 bg-[#1A1A1E] border border-white/15 rounded-sm font-mono-code text-[#D97736]">
                    {item.shortcut}
                  </kbd>
                </div>
              ))}
              <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                <span className="text-white/75">Toggle Spatial Audio</span>
                <kbd className="px-2 py-0.5 bg-[#1A1A1E] border border-white/15 rounded-sm font-mono-code text-[#D97736]">
                  M
                </kbd>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-white/5">
                <span className="text-white/75">Rotate 3D Scene (when focused)</span>
                <kbd className="px-2 py-0.5 bg-[#1A1A1E] border border-white/15 rounded-sm font-mono-code text-[#D97736]">
                  Arrow Keys
                </kbd>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-white/75">Close Modal</span>
                <kbd className="px-2 py-0.5 bg-[#1A1A1E] border border-white/15 rounded-sm font-mono-code text-[#D97736]">
                  Esc
                </kbd>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
