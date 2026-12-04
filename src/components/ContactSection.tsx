import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Phone, Copy, Check, Send } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CONTACT_CHANNELS } from '../data/portfolioData';

const CHANNEL_ICONS: Record<string, LucideIcon> = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  phone: Phone,
};

export default function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'ready'>('idle');
  const [errorText, setErrorText] = useState('');

  const primaryEmail =
    CONTACT_CHANNELS.find((c) => c.id === 'email')?.value || 'ybindushree3@gmail.com';

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormStatus('error');
      setErrorText('Please complete your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormStatus('error');
      setErrorText('Please enter a valid email address.');
      return;
    }

    setErrorText('');
    setFormStatus('ready');

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${primaryEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="border-t border-slate-200/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct contact channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium text-violet-300">Contact</p>
            <h2 className="headline-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s connect and collaborate
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Open to internship opportunities, AI/ML collaborations, hackathon teams, and
              software engineering discussions.
            </p>

            <div className="mt-8 space-y-4">
              {CONTACT_CHANNELS.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id] || Mail;
                const isCopied = copiedId === channel.id;
                return (
                  <div
                    key={channel.id}
                    className="surface-card flex items-center justify-between gap-4 rounded-xl p-4"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-400">{channel.label}</p>
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="block truncate text-sm font-medium text-white hover:text-violet-300 transition-colors"
                          >
                            {channel.value}
                          </a>
                        ) : (
                          <p className="truncate text-sm font-medium text-slate-200">
                            {channel.value}
                          </p>
                        )}
                        {channel.isPlaceholder && (
                          <p className="truncate text-xs text-slate-400">{channel.hint}</p>
                        )}
                      </div>
                    </div>

                    {!channel.isPlaceholder && (
                      <button
                        type="button"
                        onClick={() => handleCopy(channel.id, channel.value)}
                        aria-label={`Copy ${channel.label}`}
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200/15 px-3 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Client-side message composer (opens user's default mail client; no backend required) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-7 sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-white">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Compose your inquiry below to open a pre-filled email to {primaryEmail}.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-lg border border-slate-200/15 bg-[#060914]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-200/15 bg-[#060914]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-200/15 bg-[#060914]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              {formStatus === 'error' && (
                <p role="alert" className="mt-4 text-sm text-rose-300">
                  {errorText}
                </p>
              )}

              {formStatus === 'ready' && (
                <p role="status" className="mt-4 text-sm text-emerald-300">
                  Your default email application has been triggered with your drafted message.
                </p>
              )}

              <div className="mt-6 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
