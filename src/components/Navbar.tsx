import React, { useState, useEffect } from 'react';
import { Mail, Menu, X, Sun, Moon } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { useTheme } from '../context/theme';
import { GithubIcon, LinkedinIcon } from './Icons';

interface NavbarProps {
  onWarpTo: (sectionId: string) => void;
  hidden?: boolean;
}

const NAV_ITEMS = [
  { label: 'Home', target: 'hero' },
  { label: 'About', target: 'about' },
  { label: 'Hardware', target: 'hardware' },
  { label: 'Software', target: 'projects' },
  { label: 'Skills', target: 'skills' },
  { label: 'Snapshots', target: 'photos' },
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
      const next = window.scrollY > 30;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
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
      className={`fixed top-0 left-0 right-0 z-40 transition-[transform,opacity,background-color,border-color] duration-150 border-b ${
        hidden ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      } ${
        scrolled
          ? 'bg-[var(--bg-nav)] md:backdrop-blur-sm border-[var(--border-subtle)]'
          : 'bg-[var(--bg-nav-top)] border-[var(--border-muted)]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Clean Nav Tabs */}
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

        {/* Right: Social Icons & Theme Icon Toggle */}
        <div className="hidden md:flex items-center gap-2 text-[var(--text-muted)] shrink-0 ml-auto">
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
            className="ml-1 p-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-[var(--text-heading)] hover:text-[var(--accent)] flex items-center justify-center transition-colors cursor-pointer"
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Mobile Theme & Menu Toggle */}
        <div className="flex items-center gap-1.5 md:hidden ml-auto">
          <button
            type="button"
            onClick={handleToggleTheme}
            className="p-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-heading)] hover:border-[var(--accent)] cursor-pointer"
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-none border border-[var(--border-subtle)] text-[var(--text-heading)] hover:border-[var(--accent)] cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 py-4 space-y-3 max-h-[calc(100dvh-3.5rem)] overflow-y-auto">
          <nav className="grid grid-cols-2 gap-1.5 text-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.target}
                  onClick={() => handleNavClick(item.target)}
                  className={`text-left px-3.5 py-2.5 min-h-[44px] rounded-none border transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)] border-[var(--accent-border)] font-semibold'
                      : 'border-[var(--border-subtle)] text-[var(--text-body)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 pt-3 border-t border-[var(--border-muted)] text-[var(--text-muted)]">
            <a href={`mailto:${profile.email}`} aria-label="Email" className="p-2.5 border border-[var(--border-subtle)] rounded-none hover:text-[var(--accent)]">
              <Mail className="w-4 h-4" />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 border border-[var(--border-subtle)] rounded-none hover:text-[var(--accent)]">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 border border-[var(--border-subtle)] rounded-none hover:text-[var(--accent)]">
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
