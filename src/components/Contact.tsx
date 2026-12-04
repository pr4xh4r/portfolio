import React, { useState } from 'react';
import { Send, Copy, Check, Clock, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';

export const Contact: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'AI & Autonomous Systems',
    message: '',
  });
  const [transmitted, setTransmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopy = () => {
    sound.playSuccess();
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subject = encodeURIComponent(`[${formData.topic}] Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\n${formData.message}`
    );

    sound.playWarp();
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setTransmitted(true);
    sound.playSuccess();
    setFormData({
      name: '',
      email: '',
      topic: 'AI & Autonomous Systems',
      message: '',
    });
    setTimeout(() => setTransmitted(false), 6000);
  };

  return (
    <section id="contact" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] flex items-baseline gap-3 whitespace-nowrap">
          <span className="text-[var(--accent)] font-mono text-sm sm:text-base font-semibold">07</span>
          <span>Contact</span>
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
        {/* Left Column: Direct Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="dev-card p-6 rounded-[3px] space-y-5">
            <div className="flex items-center gap-2 text-[var(--text-heading)] text-sm pb-3 border-b border-[var(--border-muted)] font-semibold">
              <Mail className="w-4 h-4 text-[var(--accent)]" />
              <span>Direct Channels</span>
            </div>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Building something ambitious, partnering on AI &amp; autonomous hardware, or joining Build x? Reach out directly below.
            </p>

            {/* Email quick copy panel */}
            <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[3px] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] text-[var(--text-dim)] uppercase tracking-wider">Email</div>
                <div className="font-mono text-xs sm:text-sm text-[var(--accent)] font-semibold truncate mt-0.5">
                  {profile.email}
                </div>
              </div>
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 bg-[var(--bg-surface)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] text-[var(--text-body)] border border-[var(--border-subtle)] text-xs font-medium rounded-[3px] transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-[var(--status-green)]" /> : <Copy className="w-3.5 h-3.5 text-[var(--accent)]" />}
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
                className="p-3 bg-[var(--bg-elevated)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] text-[var(--text-body)] flex flex-col items-center gap-1.5 transition-colors text-xs font-medium rounded-[3px]"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playBlip(600, 0.03)}
                className="p-3 bg-[var(--bg-elevated)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] text-[var(--text-body)] flex flex-col items-center gap-1.5 transition-colors text-xs font-medium rounded-[3px]"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={profile.twitter}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playBlip(600, 0.03)}
                className="p-3 bg-[var(--bg-elevated)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] text-[var(--text-body)] flex flex-col items-center gap-1.5 transition-colors text-xs font-medium rounded-[3px]"
              >
                <TwitterIcon className="w-4 h-4" />
                <span>X / Twitter</span>
              </a>
            </div>

            {/* Response time */}
            <div className="pt-3 border-t border-[var(--border-muted)] flex items-center justify-between text-xs text-[var(--text-dim)]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[var(--status-green)]" />
                Typically replies within 24h
              </span>
              <span className="text-[var(--status-green)] font-medium">Open</span>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="dev-card p-6 rounded-[3px] relative">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-[var(--border-muted)] text-sm font-semibold">
              <span className="text-[var(--text-heading)]">Send a Message</span>
              <span className="text-xs font-normal text-[var(--text-dim)]">Opens your email client</span>
            </div>

            {transmitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-12 h-12 mx-auto bg-[var(--bg-elevated)] border border-[var(--status-green)] rounded-[3px] flex items-center justify-center text-[var(--status-green)]">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[var(--status-green)]">
                  Email draft ready
                </h4>
                <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
                  Your mail app should open with your message prefilled. You can also write directly to {profile.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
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
                      className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] px-3 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none rounded-[3px] placeholder:text-[var(--text-dim)] transition-colors"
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
                      className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] px-3 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none rounded-[3px] placeholder:text-[var(--text-dim)] transition-colors"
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
                    className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] px-3 py-2.5 text-sm text-[var(--text-heading)] focus:outline-none rounded-[3px] transition-colors"
                  >
                    <option value="AI & Autonomous Systems">AI &amp; Autonomous Systems</option>
                    <option value="Build X Collective">Build X Collective</option>
                    <option value="Full-Time Role or Consulting">Full-Time Role or Consulting</option>
                    <option value="Open Source Collaboration">Open Source Collaboration</option>
                    <option value="Just Saying Hello">Just Saying Hello</option>
                  </select>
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
                    placeholder="Tell me what you're building or how we can collaborate..."
                    className="w-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] focus:border-[var(--accent)] p-3 text-sm text-[var(--text-heading)] focus:outline-none rounded-[3px] placeholder:text-[var(--text-dim)] resize-none transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[var(--accent-fill)] hover:bg-[var(--accent-hover)] border border-[var(--accent-border)] text-[var(--accent-contrast)] font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 rounded-[3px] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
