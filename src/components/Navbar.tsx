import React, { useState } from 'react';
import { Shield, Sun, Moon, Menu, X } from 'lucide-react';
import { Language, Theme } from '../types';
import { TranslationContent } from '../data/translations';

interface NavbarProps {
  t: TranslationContent['nav'];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenPortal: () => void;
  portalLabel: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  t,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  onOpenPortal,
  portalLabel,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: t.home },
    { href: '#how-it-works', label: t.howItWorks },
    { href: '#risk-map', label: t.riskMap },
    { href: '#assistant', label: t.assistant },
    { href: '#safety-guide', label: t.safetyGuide },
    { href: '#about', label: t.about },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand" aria-label={t.brand}>
          <span className="brand-icon" aria-hidden="true">
            <Shield size={20} />
          </span>
          <span>{t.brand}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <label htmlFor="lang-select" className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
            Language
          </label>
          <select
            id="lang-select"
            className="lang-select"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as Language)}
            aria-label="Select language"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
            <option value="ur">اردو</option>
          </select>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? t.switchToDark : t.switchToLight}
            title={theme === 'light' ? t.switchToDark : t.switchToLight}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            className="btn btn-outline desktop-only-cta"
            onClick={onOpenPortal}
          >
            {portalLabel}
          </button>

          <a href="#risk-map" className="btn btn-primary desktop-only-cta">
            {t.exploreCta}
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.menuClose : t.menuOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              handleLinkClick();
              onOpenPortal();
            }}
          >
            {portalLabel}
          </button>
          <a
            href="#risk-map"
            className="btn btn-primary"
            onClick={handleLinkClick}
          >
            {t.exploreCta}
          </a>
        </nav>
      )}
    </header>
  );
};
