import React, { useState } from 'react';
import { Send, Copy, Check, Clock, Mail, Loader2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/theme';
import { assetUrl } from '../utils/assetUrl';
import { sound } from '../utils/audio';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';

const CUSTOM_TOPIC_VALUE = '__custom__';
// Public Web3Forms access key (safe for client-side code; override via VITE_WEB3FORMS_ACCESS_KEY if needed)
const WEB3FORMS_ACCESS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'a22aac6c-054d-44a1-81b7-9343b4f80699'
).trim();

export const Contact: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const contactBackdrop = assetUrl(
    isDark ? '/backgrounds/sea-night.webp' : '/backgrounds/sea-day.webp'
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Physical AI & Robotics',
    customTopic: '',
    message: '',
  });
  const [botcheck, setBotcheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [transmitted, setTransmitted] = useState<'web3forms' | 'mailto' | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = () => {
    sound.playSuccess();
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || botcheck) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const resolvedTopic =
      formData.topic === CUSTOM_TOPIC_VALUE ? formData.customTopic.trim() : formData.topic;
    if (!name || !email || !message || !resolvedTopic) return;

    setSubmitError(null);

    if (!WEB3FORMS_ACCESS_KEY) {
      const subject = encodeURIComponent(`[${resolvedTopic}] Message from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nTopic: ${resolvedTopic}\n\n${message}`
      );
      sound.playWarp();
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setTransmitted('mailto');
      sound.playSuccess();
      setFormData({
        name: '',
        email: '',
        topic: 'Physical AI & Robotics',
        customTopic: '',
        message: '',
      });
      setTimeout(() => setTransmitted(null), 6000);
      return;
    }

    setSubmitting(true);
    sound.playWarp();

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[${resolvedTopic}] Message from ${name}`,
          from_name: 'pr4xh4r Portfolio',
          replyto: email,
          botcheck: false,
          name,
          email,
          topic: resolvedTopic,
          message,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Could not send right now. Please try again.');
      }

      setTransmitted('web3forms');
      sound.playSuccess();
      setFormData({
        name: '',
        email: '',
        topic: 'Physical AI & Robotics',
        customTopic: '',
        message: '',
      });
      setTimeout(() => setTransmitted(null), 6000);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Something went wrong while sending your message.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
          Contact
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Theme-Synced Contact Card Backdrop */}
      <div className="dev-card bg-[var(--bg-surface)] text-[var(--text-body)] border border-[var(--border-subtle)] p-6 sm:p-8 lg:p-10 rounded-none relative overflow-hidden">
        <img
          src={contactBackdrop}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[50%_60%] [image-rendering:pixelated]"
        />
        <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 contact-card-nature-veil" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-[var(--text-heading)] text-sm pb-3 border-b border-[var(--border-muted)] font-semibold">
                <Mail className="w-4 h-4 text-[var(--accent)]" />
                <span>Get in Touch</span>
              </div>

              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Building something in robotics or edge AI, or want to work together through Build x? Drop a message here or email me.
              </p>

              {/* Email quick copy panel */}
              <div className="p-3.5 bg-[var(--bg-page)] border border-[var(--border-subtle)] rounded-none flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] text-[var(--text-dim)] uppercase tracking-wider">Email</div>
                  <div className="font-mono text-xs sm:text-sm text-[var(--accent)] font-semibold truncate mt-0.5">
                    {profile.email}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3 py-1.5 bg-[var(--bg-elevated)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] text-[var(--text-heading)] border border-[var(--border-subtle)] text-xs font-medium rounded-none transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Copy className="w-3.5 h-3.5 text-[var(--accent)]" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Social channels */}
              <div className="pt-1 grid grid-cols-3 gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playBlip(600, 0.03)}
                  className="p-3 bg-[var(--bg-page)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] text-[var(--text-heading)] flex flex-col items-center gap-1.5 transition-colors text-xs font-medium rounded-none"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playBlip(600, 0.03)}
                  className="p-3 bg-[var(--bg-page)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] text-[var(--text-heading)] flex flex-col items-center gap-1.5 transition-colors text-xs font-medium rounded-none"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={profile.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playBlip(600, 0.03)}
                  className="p-3 bg-[var(--bg-page)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] text-[var(--text-heading)] flex flex-col items-center gap-1.5 transition-colors text-xs font-medium rounded-none"
                >
                  <TwitterIcon className="w-4 h-4" />
                  <span>X / Twitter</span>
                </a>
              </div>
            </div>

            {/* Response time */}
            <div className="pt-3 border-t border-[var(--border-muted)] flex items-center justify-between text-xs text-[var(--text-dim)]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                Typically replies within 24h
              </span>
              <span className="text-[var(--accent)] font-medium">Open</span>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 lg:pl-6 lg:border-l border-[var(--border-muted)]">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-[var(--border-muted)] text-sm font-semibold">
              <span className="text-[var(--text-heading)]">Send a Message</span>
              <span className="text-xs font-normal text-[var(--text-dim)]">
                {WEB3FORMS_ACCESS_KEY ? 'Direct to inbox' : 'Opens your email client'}
              </span>
            </div>

            {transmitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-12 h-12 mx-auto bg-[var(--bg-elevated)] border border-[var(--accent)] rounded-none flex items-center justify-center text-[var(--accent)]">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[var(--accent)]">
                  {transmitted === 'web3forms' ? 'Message sent' : 'Email draft ready'}
                </h4>
                <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
                  {transmitted === 'web3forms'
                    ? 'Got it. Your message went straight to my inbox and I usually reply within 24 hours.'
                    : `Your mail app should open with your message prefilled. You can also write directly to ${profile.email}.`}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-[var(--text-muted)] block font-medium">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-[var(--bg-page)] border border-[var(--border-subtle)] focus:border-[var(--accent)] px-3 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none rounded-none placeholder:text-[var(--text-dim)] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-[var(--text-muted)] block font-medium">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@domain.com"
                      className="w-full bg-[var(--bg-page)] border border-[var(--border-subtle)] focus:border-[var(--accent)] px-3 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none rounded-none placeholder:text-[var(--text-dim)] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-[var(--text-muted)] block font-medium">
                    Topic
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full bg-[var(--bg-page)] border border-[var(--border-subtle)] focus:border-[var(--accent)] px-3 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none rounded-none transition-colors"
                  >
                    <option value="Physical AI & Robotics">Physical AI &amp; Robotics</option>
                    <option value="Build x Collaboration">Build x Collaboration</option>
                    <option value="Full-Time Role or Consulting">Full-Time Role or Consulting</option>
                    <option value="Open Source Hardware">Open Source Hardware</option>
                    <option value="Just Saying Hello">Just Saying Hello</option>
                    <option value={CUSTOM_TOPIC_VALUE}>Other (Type your own)</option>
                  </select>
                  {formData.topic === CUSTOM_TOPIC_VALUE && (
                    <input
                      type="text"
                      required
                      value={formData.customTopic}
                      onChange={(e) => setFormData({ ...formData, customTopic: e.target.value })}
                      placeholder="Type your topic..."
                      aria-label="Custom topic"
                      autoFocus
                      className="w-full bg-[var(--bg-page)] border border-[var(--border-subtle)] focus:border-[var(--accent)] px-3 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none rounded-none placeholder:text-[var(--text-dim)] transition-colors"
                    />
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-[var(--text-muted)] block font-medium">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="What are you working on?"
                    className="w-full bg-[var(--bg-page)] border border-[var(--border-subtle)] focus:border-[var(--accent)] p-3 text-sm text-[var(--text-heading)] focus:outline-none rounded-none placeholder:text-[var(--text-dim)] resize-none transition-colors"
                  ></textarea>
                </div>

                {submitError && (
                  <p role="alert" className="text-xs text-red-500 dark:text-red-400">
                    {submitError}{' '}
                    <a
                      href={`mailto:${profile.email}`}
                      className="underline hover:text-[var(--accent)]"
                    >
                      Email {profile.email} instead
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="cred-tactile-btn w-full py-3 font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 rounded-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
