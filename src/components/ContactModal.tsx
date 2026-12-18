import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ENQUIRY_TOPICS } from '../data/iclData';
import { prefersReducedMotion, setSmoothScrollPaused } from '../lib/motion';

interface ContactModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  companyName: string;
  workEmail: string;
  phoneNumber: string;
  lookingFor: string;
  message: string;
  consent: boolean;
}

export function ContactModal({
  isOpen,
  initialTopic,
  onClose,
}: ContactModalProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    companyName: '',
    workEmail: '',
    phoneNumber: '',
    lookingFor: initialTopic || '',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const [rendered, setRendered] = useState(isOpen);
  const [visible, setVisible] = useState(isOpen && prefersReducedMotion());

  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        lookingFor: initialTopic || prev.lookingFor || '',
      }));
    }
  }, [isOpen, initialTopic]);

  useEffect(() => {
    setSmoothScrollPaused('modal', isOpen);

    if (isOpen) {
      if (!wasOpenRef.current) {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
      }
      wasOpenRef.current = true;
      setRendered(true);
      document.body.style.overflow = 'hidden';

      if (prefersReducedMotion()) {
        setVisible(true);
        const timer = window.setTimeout(() => {
          firstInputRef.current?.focus();
        }, 10);
        return () => clearTimeout(timer);
      }

      let raf1 = 0;
      let raf2 = 0;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
          firstInputRef.current?.focus();
        });
      });

      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      setVisible(false);
      document.body.style.overflow = '';

      const restoreFocus = () => {
        if (
          previousFocusRef.current &&
          typeof previousFocusRef.current.focus === 'function'
        ) {
          previousFocusRef.current.focus();
        }
        previousFocusRef.current = null;
      };

      if (prefersReducedMotion()) {
        setRendered(false);
        restoreFocus();
        return;
      }

      const timer = window.setTimeout(() => {
        setRendered(false);
        restoreFocus();
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Focus trap + Escape handling while rendered & open
  useEffect(() => {
    if (!isOpen || !rendered) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialog.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !dialog.contains(document.activeElement)
          ) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, rendered, onClose]);

  useEffect(() => {
    return () => {
      setSmoothScrollPaused('modal', false);
      document.body.style.overflow = '';
    };
  }, []);

  if (!rendered) return null;

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company name.';
    }
    if (!form.workEmail.trim()) {
      nextErrors.workEmail = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid email address.';
    }
    if (!form.lookingFor) {
      nextErrors.lookingFor = 'Please select what you are looking for.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please share a brief message.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setForm({
      fullName: '',
      companyName: '',
      workEmail: '',
      phoneNumber: '',
      lookingFor: '',
      message: '',
      consent: false,
    });
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C352D]/70 backdrop-blur-[2px] transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className={`relative w-full max-w-[620px] max-h-[90vh] overflow-y-auto bg-[#FBF7F1] text-[#1C352D] border border-[#1C352D]/15 p-6 sm:p-10 transition-[opacity,transform] duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          visible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-[18px] scale-[0.985] motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100'
        }`}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="type-eyebrow text-[#7C5E33] mb-2">
              START A CONVERSATION
            </p>
            <h2 id="contact-modal-title" className="type-h3 text-[#1C352D]">
              Tell us about your business.
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 text-[#1C352D] hover:text-[#7C5E33] transition-colors duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer shrink-0"
            aria-label="Close contact dialog"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 border-t border-[#1C352D]/15">
            <h3 className="type-h3 text-[#1C352D] mb-3">
              Thank you, {form.fullName}.
            </h3>
            <p className="type-body text-[#5C6B62] mb-6">
              Your enquiry regarding{' '}
              <span className="text-[#1C352D] font-medium">
                {form.lookingFor}
              </span>{' '}
              for {form.companyName} has been received. A partner from ICL will be in touch with you shortly.
            </p>
            <p className="type-small text-[#7C5E33] mb-8">
              Prototype preview only — no external submission was sent.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="icl-btn-secondary type-btn"
            >
              Return to page
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-full-name"
                  className="block font-sans font-medium text-[13px] tracking-[0.04em] text-[#1C352D] mb-2"
                >
                  Full name*
                </label>
                <input
                  ref={firstInputRef}
                  id="contact-full-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  className="w-full h-11 px-3.5 bg-transparent border border-[#1C352D]/25 text-[#1C352D] font-sans text-[15px] focus:border-[#1C352D] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1.5 font-sans text-[13px] text-[#8B2E2E]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-company-name"
                  className="block font-sans font-medium text-[13px] tracking-[0.04em] text-[#1C352D] mb-2"
                >
                  Company name*
                </label>
                <input
                  id="contact-company-name"
                  type="text"
                  required
                  value={form.companyName}
                  onChange={(e) =>
                    setForm({ ...form, companyName: e.target.value })
                  }
                  className="w-full h-11 px-3.5 bg-transparent border border-[#1C352D]/25 text-[#1C352D] font-sans text-[15px] focus:border-[#1C352D] focus:outline-none"
                />
                {errors.companyName && (
                  <p className="mt-1.5 font-sans text-[13px] text-[#8B2E2E]">
                    {errors.companyName}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-work-email"
                  className="block font-sans font-medium text-[13px] tracking-[0.04em] text-[#1C352D] mb-2"
                >
                  Work email*
                </label>
                <input
                  id="contact-work-email"
                  type="email"
                  required
                  value={form.workEmail}
                  onChange={(e) =>
                    setForm({ ...form, workEmail: e.target.value })
                  }
                  className="w-full h-11 px-3.5 bg-transparent border border-[#1C352D]/25 text-[#1C352D] font-sans text-[15px] focus:border-[#1C352D] focus:outline-none"
                />
                {errors.workEmail && (
                  <p className="mt-1.5 font-sans text-[13px] text-[#8B2E2E]">
                    {errors.workEmail}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block font-sans font-medium text-[13px] tracking-[0.04em] text-[#1C352D] mb-2"
                >
                  Phone number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phoneNumber}
                  onChange={(e) =>
                    setForm({ ...form, phoneNumber: e.target.value })
                  }
                  className="w-full h-11 px-3.5 bg-transparent border border-[#1C352D]/25 text-[#1C352D] font-sans text-[15px] focus:border-[#1C352D] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-looking-for"
                className="block font-sans font-medium text-[13px] tracking-[0.04em] text-[#1C352D] mb-2"
              >
                What are you looking for?*
              </label>
              <select
                id="contact-looking-for"
                required
                value={form.lookingFor}
                onChange={(e) =>
                  setForm({ ...form, lookingFor: e.target.value })
                }
                className="w-full h-11 px-3.5 bg-[#FBF7F1] border border-[#1C352D]/25 text-[#1C352D] font-sans text-[15px] focus:border-[#1C352D] focus:outline-none"
              >
                <option value="">Select an option</option>
                {ENQUIRY_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
              {errors.lookingFor && (
                <p className="mt-1.5 font-sans text-[13px] text-[#8B2E2E]">
                  {errors.lookingFor}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-sans font-medium text-[13px] tracking-[0.04em] text-[#1C352D] mb-2"
              >
                Message*
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full p-3.5 bg-transparent border border-[#1C352D]/25 text-[#1C352D] font-sans text-[15px] focus:border-[#1C352D] focus:outline-none resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 font-sans text-[13px] text-[#8B2E2E]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex items-start gap-3 pt-1">
              <input
                id="contact-consent"
                type="checkbox"
                checked={form.consent}
                onChange={(e) =>
                  setForm({ ...form, consent: e.target.checked })
                }
                className="mt-1 w-4 h-4 accent-[#1C352D] shrink-0 cursor-pointer"
              />
              <label
                htmlFor="contact-consent"
                className="font-sans text-[14px] leading-[22px] text-[#5C6B62] cursor-pointer"
              >
                Keep me updated with insights, events, and occasional communications from ICL. I understand I can opt out anytime.
              </label>
            </div>

            <div className="pt-3 flex items-center justify-end gap-4">
              <button type="submit" className="icl-btn-primary type-btn">
                Send enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
