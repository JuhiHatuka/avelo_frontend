'use client';
import { useEffect } from 'react';

interface PopupFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PopupForm({ isOpen, onClose }: PopupFormProps) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-[560px] mx-4 rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left panel */}
          <div
            className="p-8 flex flex-col justify-between"
            style={{ background: 'linear-gradient(160deg,#32D851 0%,#005529 100%)' }}
          >
            <div>
              <div className="flex items-center gap-2 mb-8">
                <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1C3.69 1 1 3.69 1 7s2.69 6 6 6c.67 0 1.32-.11 1.93-.31l2.5 1.51-.6-2.41A5.96 5.96 0 0013 7c0-3.31-2.69-6-6-6z" fill="white"/>
                  </svg>
                </div>
                <span className="text-white font-bold text-[18px]">avelo</span>
              </div>
              <h2 className="text-[36px] font-bold text-white leading-tight">
                Grow Better<br/>with Avelo<br/>today
              </h2>
            </div>
            <p className="text-white/70 text-[13px]">
              Join 10,000+ businesses already growing on WhatsApp.
            </p>
          </div>

          {/* Right panel */}
          <div className="bg-white p-8">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              aria-label="Close"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M13 1L1 13" stroke="#0F0F0D" strokeWidth="1.75" strokeLinecap="round"/>
              </svg>
            </button>

            <h3 className="text-[22px] font-bold text-[#0F0F0D] mb-1">Get Started</h3>
            <p className="text-[14px] text-[#555] mb-6">Welcome to Avelo – Let&apos;s get started</p>

            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[14px] outline-none focus:border-[#32D851] transition-colors"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[14px] outline-none focus:border-[#32D851] transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[14px] outline-none focus:border-[#32D851] transition-colors"
              />
              <textarea
                placeholder="Your Requirement"
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[14px] outline-none focus:border-[#32D851] transition-colors resize-none"
              />

              <label className="flex items-start gap-2 text-[12px] text-[#555]">
                <input type="checkbox" className="mt-0.5 accent-[#32D851]" />
                <span>Allow Avelo to use your data to improve and personalise our services</span>
              </label>

              <button
                type="submit"
                className="w-full py-3.5 text-white text-[15px] font-bold rounded-xl transition-all hover:brightness-110"
                style={{ background: 'linear-gradient(135deg,#32D851,#005529)' }}
              >
                Send your inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
