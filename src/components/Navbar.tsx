import React, { useState, useEffect } from 'react';
import { Mail, Menu, X, Sun, Moon } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { useTheme } from '../context/theme';
import { GithubIcon, LinkedinIcon } from './Icons';
import { assetUrl } from '../utils/assetUrl';

interface NavbarProps {
  onWarpTo: (sectionId: string) => void;
  hidden?: boolean;
}

const NAV_ITEMS = [
  { label: 'Home', target: 'hero' },
  { label: 'About', target: 'about' },
  { label: 'Experience', target: 'experience' },
  { label: 'Hardware', target: 'hardware' },
  { label: 'Software', target: 'projects' },
  { label: 'Skills', target: 'skills' },
  { label: 'Art', target: 'photos' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onWarpTo,
  hidden = false,
}) => {
  const { profile } = PORTFOLIO_DATA;
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const handleToggleTheme = () => {
    sound.playBlip(theme === 'dark' ? 840 : 580, 0.03);
    toggleTheme();
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.target);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (target: string) => {
    sound.playBlip(720, 0.03);
    setActiveSection(target);
    onWarpTo(target);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 border-b ${
        hidden ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      } ${
        scrolled
          ? 'bg-[var(--bg-nav)] backdrop-blur-md border-[var(--border-subtle)]'
          : 'bg-[var(--bg-nav-top)] backdrop-blur-sm border-[var(--border-muted)]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Left: ASCII Brand */}
        <button
          onClick={() => handleNavClick('hero')}
          className="text-sm sm:text-base font-bold font-mono tracking-tight text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors focus:outline-none flex items-center gap-2.5 group cursor-pointer shrink-0"
        >
          <div className="w-7 h-7 rounded-full overflow-hidden bg-[var(--bg-elevated)] border border-[var(--accent-border)] flex items-center justify-center group-hover:border-[var(--accent)] transition-colors">
            <img src={assetUrl('/hero_avatar.png')} alt="pr4xh4r" className="w-full h-full object-cover object-top scale-110" />
          </div>
          <span>pr4xh4r</span>
        </button>

        {/* Center: Clean Nav Tabs */}
        <nav className="hidden md:flex items-center gap-1 text-xs font-medium">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <button
                key={item.target}
                onClick={() => handleNavClick(item.target)}
                className={`px-3 py-1.5 rounded-none transition-colors focus:outline-none cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Social Icons & Theme Toggle */}
        <div className="hidden sm:flex items-center gap-2 text-[var(--text-muted)] shrink-0">
          <a
            href={`mailto:${profile.email}`}
            className="p-1.5 rounded-none border border-transparent hover:border-[var(--border-subtle)] hover:text-[var(--accent)] transition-colors"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-none border border-transparent hover:border-[var(--border-subtle)] hover:text-[var(--accent)] transition-colors"
            title="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-none border border-transparent hover:border-[var(--border-subtle)] hover:text-[var(--accent)] transition-colors"
            title="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={handleToggleTheme}
            className="ml-1 px-2.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-[var(--text-heading)] hover:text-[var(--accent)] flex items-center gap-1.5 text-[11px] font-mono transition-colors cursor-pointer"
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden lg:inline">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
          </button>
        </div>

        {/* Mobile Theme & Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:hidden">
          <button
            type="button"
            onClick={handleToggleTheme}
            className="p-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-heading)] hover:border-[var(--accent)]"
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-none border border-[var(--border-subtle)] text-[var(--text-heading)] hover:border-[var(--accent)]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-5 py-5 space-y-4">
          <nav className="flex flex-col space-y-1.5 text-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.target}
                  onClick={() => handleNavClick(item.target)}
                  className={`text-left px-3 py-2 rounded-none transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)] font-semibold'
                      : 'text-[var(--text-body)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 pt-3 border-t border-[var(--border-muted)] text-[var(--text-muted)]">
            <a href={`mailto:${profile.email}`} className="p-1.5 border border-[var(--border-subtle)] rounded-none hover:text-[var(--accent)]">
              <Mail className="w-4 h-4" />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="p-1.5 border border-[var(--border-subtle)] rounded-none hover:text-[var(--accent)]">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="p-1.5 border border-[var(--border-subtle)] rounded-none hover:text-[var(--accent)]">
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
