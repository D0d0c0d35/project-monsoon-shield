import React, { useEffect, useRef } from 'react';
import { ArrowDown, MessageSquare, ShieldAlert, Droplets, Users } from 'lucide-react';
import { TranslationContent } from '../data/translations';
import { useMagnetic } from '../utils/useMagnetic';

interface HeroAndStoryProps {
  hero: TranslationContent['hero'];
  story: TranslationContent['story'];
  howItWorks: TranslationContent['howItWorks'];
}

export const HeroAndStory: React.FC<HeroAndStoryProps> = ({
  hero,
  story,
  howItWorks,
}) => {
  const primaryCtaRef = useMagnetic<HTMLAnchorElement>(0.2);
  const secondaryCtaRef = useMagnetic<HTMLAnchorElement>(0.2);
  const mapCtaRef = useMagnetic<HTMLAnchorElement>(0.2);
  const scene1Ref = useRef<HTMLDivElement | null>(null);
  const scene2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = [scene1Ref.current, scene2Ref.current].filter(Boolean) as HTMLElement[];
    if (prefersReduced) {
      targets.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.18 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="home" className="hero">
        <img
          src="/images/hero-monsoon.jpg"
          alt="Rain-soaked Indian city neighborhood street during monsoon dusk"
          className="photo-bg"
        />
        <div className="photo-overlay" aria-hidden="true" />
        <div className="container hero-content">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="hero-title">{hero.headline}</h1>
          <p className="hero-subtitle">{hero.supporting}</p>
          <div className="hero-actions">
            <a ref={primaryCtaRef} href="#risk-map" className="btn btn-primary magnetic-btn">
              {hero.primaryBtn}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a ref={secondaryCtaRef} href="#assistant" className="btn btn-secondary magnetic-btn">
              <MessageSquare size={17} aria-hidden="true" />
              {hero.secondaryBtn}
            </a>
          </div>
          <div className="hero-badge">
            <ShieldAlert size={15} aria-hidden="true" />
            <span>{hero.badge}</span>
          </div>
          <div className="glass-widget" role="note">
            <Droplets size={16} color="var(--cyan)" aria-hidden="true" />
            <span>Simulated Demo · 6 Sample Jabalpur Areas · 3 Rainfall Scenarios</span>
          </div>
        </div>
      </section>

      <section className="story-section" aria-label={story.scene1Label}>
        <img
          src="/images/scene-rain.jpg"
          alt="Indian neighborhood street during heavy monsoon rain"
          className="photo-bg"
        />
        <div className="photo-overlay" aria-hidden="true" />
        <div ref={scene1Ref} className="container story-content reveal-on-scroll">
          <span className="eyebrow">{story.scene1Label}</span>
          <h2 className="story-headline">{story.scene1Headline}</h2>
          <p className="story-body">{story.scene1Body}</p>
          <div className="glass-widget" role="note">
            <Droplets size={16} color="var(--cyan)" aria-hidden="true" />
            <span>Illustrative Context · Low, Medium &amp; Heavy Rain Modes</span>
          </div>
        </div>
      </section>

      <section className="story-section" aria-label={story.scene2Label}>
        <img
          src="/images/scene-community.jpg"
          alt="Neighborhood residents preparing together before monsoon rain"
          className="photo-bg"
        />
        <div className="photo-overlay" aria-hidden="true" />
        <div ref={scene2Ref} className="container story-content reveal-on-scroll">
          <span className="eyebrow">{story.scene2Label}</span>
          <h2 className="story-headline">{story.scene2Headline}</h2>
          <p className="story-body">{story.scene2Body}</p>
          <div className="glass-widget" role="note">
            <Users size={16} color="var(--cyan)" aria-hidden="true" />
            <span>Community Prep · Local-Only Demo Observations</span>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section">
        <div className="container">
          <span className="eyebrow">{howItWorks.eyebrow}</span>
          <h2 className="section-heading">{howItWorks.heading}</h2>
          <div className="steps-grid">
            {howItWorks.steps.map((step) => (
              <article key={step.num} className="step-card">
                <div className="step-num" aria-hidden="true">
                  {step.num}
                </div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700 }}>
                  {step.title}
                </h3>
                <div className="step-divider" />
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  {step.desc}
                </p>
              </article>
            ))}
          </div>
          <a ref={mapCtaRef} href="#risk-map" className="btn btn-primary magnetic-btn">
            {howItWorks.cta}
            <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
};
