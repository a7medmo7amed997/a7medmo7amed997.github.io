import React, { useRef, useState } from 'react';
import { Mail, MapPin, Phone, CheckCircle, Send, Loader2, Copy, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';
import BlackMap from './BlackMap';
import Toast from './Toast';
import SectionHeader from './SectionHeader';

// --- EmailJS configuration -------------------------------------------------
// Pulled from environment variables so the real IDs never live in source.
// See the setup notes at the bottom of this file (or the README snippet
// I'm sending alongside this) for how to get these three values.
const sanitizeEnvVar = (val: any): string => {
  if (typeof val !== 'string') return '';
  return val.replace(/['"]/g, '').trim();
};

const rawServiceID = sanitizeEnvVar(import.meta.env.VITE_EMAILJS_SERVICE_ID);
const rawTemplateID = sanitizeEnvVar(import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
const rawPublicKey = sanitizeEnvVar(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

const allConfigValues = [rawServiceID, rawTemplateID, rawPublicKey].filter(Boolean);

let EMAILJS_SERVICE_ID = rawServiceID;
let EMAILJS_TEMPLATE_ID = rawTemplateID;
let EMAILJS_PUBLIC_KEY = rawPublicKey;

// Auto-heal: If the keys are swapped/scrambled (extremely common during manual environment configuration),
// we intelligently classify and assign them based on their standard formats:
// - Service IDs always start with "service_"
// - Template IDs always start with "template_"
// - Public Keys are alphanumeric strings that do not start with "service_" or "template_"
if (allConfigValues.length === 3) {
  const detectedService = allConfigValues.find(v => v.startsWith('service_'));
  const detectedTemplate = allConfigValues.find(v => v.startsWith('template_'));
  const detectedPublicKey = allConfigValues.find(v => !v.startsWith('service_') && !v.startsWith('template_'));

  if (detectedService) EMAILJS_SERVICE_ID = detectedService;
  if (detectedTemplate) EMAILJS_TEMPLATE_ID = detectedTemplate;
  if (detectedPublicKey) EMAILJS_PUBLIC_KEY = detectedPublicKey;
}

type FormState = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !formRef.current) return;

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setErrorMessage(
        'Email sending is not configured yet. Add your EmailJS credentials to .env.'
      );
      setFormState('error');
      return;
    }

    setFormState('sending');

    try {
      // Explicitly initialize EmailJS with the public key
      emailjs.init(EMAILJS_PUBLIC_KEY);

      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setFormState('success');
      setShowToast(true);
    } catch (err: any) {
      console.error('EmailJS send failed:', err);
      const detail = err?.text || err?.message || (typeof err === 'string' ? err : '');
      setErrorMessage(
        `Something went wrong sending your message${detail ? `: ${detail}` : ''}. Please try again or email me directly.`
      );
      setFormState('error');
    }
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setFormState('idle');
    setErrorMessage('');
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(id);
      setTimeout(() => setCopiedText(null), 2000);
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      id="contact"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-35px' }}
      className="py-8 sm:py-12 lg:py-16 flex flex-col gap-6 scroll-mt-28"
    >
      <SectionHeader
        titleText="Contact"
        titleAccent="Me"
        subtitle="Let's Work Together"
        className="mb-12"
      />

      {/* Row 1: Contact Cards Grid (Symmetric heights) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-2">
        {/* Left column: Location info card */}
        <div className="lg:col-span-5 w-full flex flex-col">
          <motion.div
            variants={itemVariants}
            className="liquid-glass p-6 rounded-3xl flex flex-col gap-3 group hover:scale-[1.02] transition-transform duration-300 h-full justify-center"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400">
                <MapPin className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-semibold text-white">Location</h3>
            </div>
            <p className="text-xs text-white/60 pl-11">Riyadh, Saudi Arabia</p>
          </motion.div>
        </div>

        {/* Right column: Email & WhatsApp info cards */}
        <div className="lg:col-span-7 w-full">
          {/* Row of Email and Phone inside a grid to keep equal height */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
            <motion.div
              variants={itemVariants}
              className="liquid-glass p-6 rounded-3xl flex flex-col gap-3 group/card hover:scale-[1.02] transition-transform duration-300 h-full justify-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-white">Email</h3>
              </div>
              <div className="pl-11 relative">
                <button
                  onClick={() => handleCopy('ahmedmohamed24997@gmail.com', 'email')}
                  className="group/item flex items-center gap-2 text-xs text-white/60 hover:text-emerald-400 transition-colors duration-200 cursor-pointer text-left w-full relative py-1"
                  title="Click to copy email"
                >
                  <span className="break-all font-mono">ahmedmohamed24997@gmail.com</span>
                  <Copy className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200 text-emerald-400" />

                  <AnimatePresence>
                    {copiedText === 'email' && (
                      <motion.span
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: -26, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                        className="absolute left-0 bg-emerald-500 text-slate-950 font-bold font-mono text-[10px] px-2 py-0.5 rounded-md shadow-[0_4px_12px_rgba(16,185,129,0.3)] pointer-events-none z-20 whitespace-nowrap"
                      >
                        Copied!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="liquid-glass p-6 rounded-3xl flex flex-col gap-3 group/card hover:scale-[1.02] transition-transform duration-300 h-full justify-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Phone className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-white">WhatsApp & Call</h3>
              </div>
              <div className="pl-11 flex flex-wrap items-center gap-x-2 gap-y-1">
                <div className="relative inline-block">
                  <button
                    onClick={() => handleCopy('+966 53 982 6756', 'phone1')}
                    className="group/item flex items-center gap-1.5 text-xs text-white/60 hover:text-emerald-400 transition-colors duration-200 cursor-pointer text-left relative py-1"
                    title="Click to copy number"
                  >
                    <span className="font-mono text-[11px] whitespace-nowrap">+966 53 982 6756</span>
                    <Copy className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200 text-emerald-400" />

                    <AnimatePresence>
                      {copiedText === 'phone1' && (
                        <motion.span
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: -26, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.9 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                          className="absolute left-0 bg-emerald-500 text-slate-950 font-bold font-mono text-[10px] px-2 py-0.5 rounded-md shadow-[0_4px_12px_rgba(16,185,129,0.3)] pointer-events-none z-20 whitespace-nowrap"
                        >
                          Copied!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <span className="text-white/20 text-[11px] select-none mx-0.5">|</span>

                <div className="relative inline-block">
                  <button
                    onClick={() => handleCopy('+966 58 020 5720', 'phone2')}
                    className="group/item flex items-center gap-1.5 text-xs text-white/60 hover:text-emerald-400 transition-colors duration-200 cursor-pointer text-left relative py-1"
                    title="Click to copy number"
                  >
                    <span className="font-mono text-[11px] whitespace-nowrap">+966 58 020 5720</span>
                    <Copy className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200 text-emerald-400" />

                    <AnimatePresence>
                      {copiedText === 'phone2' && (
                        <motion.span
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: -26, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.9 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                          className="absolute left-0 bg-emerald-500 text-slate-950 font-bold font-mono text-[10px] px-2 py-0.5 rounded-md shadow-[0_4px_12px_rgba(16,185,129,0.3)] pointer-events-none z-20 whitespace-nowrap"
                        >
                          Copied!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Row 2: Map and Send Message Form (Shared top alignment and equal heights) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left column: Map wrapper */}
        <div className="lg:col-span-5 w-full flex flex-col h-full">
          <motion.div variants={itemVariants} className="w-full h-full flex-1 flex flex-col">
            <BlackMap />
          </motion.div>
        </div>

        {/* Right column: Form wrapper */}
        <div className="lg:col-span-7 w-full flex flex-col h-full">
          {/* Form container card with transition states */}
          <motion.div
            variants={itemVariants}
            className="liquid-glass-strong p-6 sm:p-8 rounded-[2rem] flex flex-col gap-6 w-full justify-between h-full relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {formState === 'success' ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center text-center justify-center py-12 px-4 h-full"
                >
                  <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping duration-[3000ms]" />
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 max-w-sm mb-8 leading-relaxed">
                    Thank you, {name}! Your message has been sent directly to my inbox. I'll get back to you shortly.
                  </p>

                  <button
                    onClick={handleResetForm}
                    className="group relative flex items-center justify-center gap-2 rounded-xl text-xs font-semibold px-6 py-3 text-white transition-all duration-300 hover:scale-[1.01] cursor-pointer overflow-hidden text-center"
                  >
                    <div className="absolute inset-0 border border-white/20 rounded-xl transition-all duration-300 group-hover:opacity-0" />
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-md rounded-xl group-hover:inset-[1.5px] group-hover:bg-neutral-950 transition-all duration-300" />
                    <span className="relative z-10 text-white/80 group-hover:text-emerald-300">Send Another Message</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-base font-semibold text-white font-raleway tracking-wider uppercase border-b border-white/10 pb-4 mb-6 flex items-center gap-2">
                      <Send className="w-4 h-4 text-emerald-400" />
                      Send a Message
                    </h3>

                    <form ref={formRef} className="flex flex-col gap-5" onSubmit={handleFormSubmit}>
                      <input type="hidden" name="time" value={new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })} />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative group">
                          <input
                            type="text"
                            id="contact-name"
                            name="name"
                            aria-label="Your Name"
                            required
                            disabled={formState === 'sending'}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your Name"
                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-5 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.04] transition-all duration-300 disabled:opacity-50"
                          />
                        </div>

                        <div className="relative group">
                          <input
                            type="email"
                            id="contact-email"
                            name="email"
                            aria-label="Your Email"
                            required
                            disabled={formState === 'sending'}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your Email"
                            className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-5 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.04] transition-all duration-300 disabled:opacity-50"
                          />
                        </div>
                      </div>

                      <div className="relative group">
                        <textarea
                          id="contact-message"
                          name="message"
                          aria-label="How can I help you?"
                          required
                          disabled={formState === 'sending'}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="How can I help you?"
                          rows={5}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-2xl px-5 py-3.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.04] transition-all duration-300 resize-none disabled:opacity-50"
                        ></textarea>
                      </div>

                      {/* Inline error state — shown without losing the user's typed input */}
                      <AnimatePresence>
                        {formState === 'error' && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-start gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                          >
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{errorMessage}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Premium Submit Button */}
                      <button
                        type="submit"
                        disabled={formState === 'sending'}
                        className="group relative flex items-center justify-center gap-2 rounded-2xl text-sm font-semibold py-4 text-white transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer overflow-hidden w-full text-center mt-2 disabled:opacity-80"
                      >
                        <div className="absolute inset-0 border border-white/20 rounded-2xl transition-all duration-300 group-hover:opacity-0" />
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-md rounded-2xl group-hover:inset-[1.5px] group-hover:bg-neutral-950 transition-all duration-300" />

                        <span className="relative z-10 flex items-center gap-2">
                          {formState === 'sending' ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <span>Send Message</span>
                          )}
                        </span>
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Subtle floating toast notification */}
      <Toast
        isOpen={showToast}
        message="Your message has been sent. Thank you!"
        onClose={() => setShowToast(false)}
      />
    </motion.div>
  );
}