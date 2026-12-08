import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  PhoneCall,
  Trash2,
  Camera,
  AlertTriangle,
  Shield,
} from 'lucide-react';
import { DemoReport, ReportType } from '../types';
import { TranslationContent } from '../data/translations';

interface SafetyAndDirectoryProps {
  safety: TranslationContent['safety'];
  directory: TranslationContent['directory'];
  report: TranslationContent['report'];
  about: TranslationContent['about'];
  footer: TranslationContent['footer'];
  nav: TranslationContent['nav'];
}

const REPORTS_STORAGE_KEY = 'monsoon-shield-demo-reports';

export const SafetyAndDirectory: React.FC<SafetyAndDirectoryProps> = ({
  safety,
  directory,
  report,
  about,
  footer,
  nav,
}) => {
  const [reports, setReports] = useState<DemoReport[]>(() => {
    try {
      const saved = localStorage.getItem(REPORTS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as DemoReport[]) : [];
    } catch {
      return [];
    }
  });

  const [type, setType] = useState<ReportType>('waterlogging');
  const [area, setArea] = useState('');
  const [description, setDescription] = useState('');
  const [photoName, setPhotoName] = useState<string | undefined>(undefined);
  const [areaError, setAreaError] = useState('');
  const [descError, setDescError] = useState('');
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [reports]);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    if (!area.trim()) {
      setAreaError(report.validationArea);
      valid = false;
    } else {
      setAreaError('');
    }
    if (!description.trim()) {
      setDescError(report.validationDesc);
      valid = false;
    } else {
      setDescError('');
    }
    if (!valid) return;

    const newReport: DemoReport = {
      id: String(Date.now()),
      type,
      area: area.trim(),
      description: description.trim(),
      photoName,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setReports((prev) => [newReport, ...prev]);
    setArea('');
    setDescription('');
    setPhotoName(undefined);
    setJustSaved(true);
  };

  const handleClearReports = () => {
    setReports([]);
    setJustSaved(false);
  };

  return (
    <>
      {/* Safety Guide */}
      <section id="safety-guide" className="section section-surface">
        <div className="container">
          <span className="eyebrow">{safety.eyebrow}</span>
          <h2 className="section-heading">{safety.heading}</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 680, marginBottom: '2rem' }}>
            {safety.disclaimer}
          </p>

          <div className="cards-3">
            {safety.cards.map((card) => (
              <article key={card.phase} className="panel-card">
                <span className="eyebrow">{card.phase}</span>
                <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.15rem', fontWeight: 800 }}>
                  {card.title}
                </h3>
                <ul style={{ margin: 0, paddingInlineStart: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {card.items.map((item, idx) => (
                    <li key={idx} style={{ marginBottom: '0.45rem' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: '1.5rem',
              padding: '1rem 1.25rem',
              borderRadius: 14,
              backgroundColor: 'var(--risk-mod-bg)',
              color: 'var(--risk-mod)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontWeight: 700,
              fontSize: '0.92rem',
            }}
          >
            <AlertTriangle size={18} aria-hidden="true" />
            <span>{safety.urgentNote}</span>
          </div>
        </div>
      </section>

      {/* Emergency Resource Directory */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">{directory.eyebrow}</span>
          <h2 className="section-heading">{directory.heading}</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 680, marginBottom: '2rem' }}>
            {directory.note}
          </p>

          <div className="cards-2">
            {directory.categories.map((cat) => (
              <article key={cat.title} className="panel-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <PhoneCall size={17} color="var(--violet)" aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
                    {cat.title}
                  </h3>
                </div>
                <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {cat.desc}
                </p>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '0.35rem 0.75rem',
                    borderRadius: 8,
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px dashed var(--border-subtle)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                  }}
                >
                  {cat.contactPlaceholder}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Community Reporting Demo */}
      <section className="section section-surface">
        <div className="container">
          <span className="eyebrow">{report.eyebrow}</span>
          <h2 className="section-heading">{report.heading}</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 660, marginBottom: '2rem' }}>
            {report.subtitle}
          </p>

          <div className="cards-2">
            <form className="panel-card" onSubmit={handleReportSubmit} noValidate>
              {justSaved && (
                <div className="success-banner" role="status">
                  <ShieldCheck size={16} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} aria-hidden="true" />
                  {report.savedBanner}
                </div>
              )}

              <div className="form-field" style={{ marginBottom: '1rem' }}>
                <label htmlFor="report-type" className="form-label">
                  {report.typeLabel}
                </label>
                <select
                  id="report-type"
                  className="form-select"
                  value={type}
                  onChange={(e) => setType(e.target.value as ReportType)}
                >
                  <option value="waterlogging">{report.types.waterlogging}</option>
                  <option value="blocked_drain">{report.types.blocked_drain}</option>
                  <option value="submerged_hazard">{report.types.submerged_hazard}</option>
                  <option value="other">{report.types.other}</option>
                </select>
              </div>

              <div className="form-field" style={{ marginBottom: '1rem' }}>
                <label htmlFor="report-area" className="form-label">
                  {report.areaLabel} *
                </label>
                <input
                  id="report-area"
                  type="text"
                  className="form-input"
                  placeholder={report.areaPlaceholder}
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                />
                {areaError && (
                  <div className="error-text" role="alert">
                    {areaError}
                  </div>
                )}
              </div>

              <div className="form-field" style={{ marginBottom: '1rem' }}>
                <label htmlFor="report-desc" className="form-label">
                  {report.descLabel} *
                </label>
                <textarea
                  id="report-desc"
                  rows={3}
                  className="form-textarea"
                  placeholder={report.descPlaceholder}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                {descError && (
                  <div className="error-text" role="alert">
                    {descError}
                  </div>
                )}
              </div>

              <div className="form-field" style={{ marginBottom: '1.25rem' }}>
                <label htmlFor="report-photo" className="form-label">
                  {report.photoLabel}
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <label
                    htmlFor="report-photo"
                    className="btn btn-outline"
                    style={{ fontSize: '0.84rem', padding: '0.45rem 0.9rem' }}
                  >
                    <Camera size={15} aria-hidden="true" />
                    <span>{photoName || report.photoLabel}</span>
                  </label>
                  <input
                    id="report-photo"
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setPhotoName(file ? file.name : undefined);
                    }}
                  />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {report.photoHint}
                  </span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary">
                {report.submitBtn}
              </button>
            </form>

            <div className="panel-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
                  {report.recentTitle}
                </h3>
                {reports.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                    onClick={handleClearReports}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    {report.clearBtn}
                  </button>
                )}
              </div>

              {reports.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {report.emptyList}
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {reports.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        padding: '0.85rem',
                        borderRadius: 12,
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, color: 'var(--violet)', marginBottom: '0.25rem' }}>
                        <span>{report.types[item.type]}</span>
                        <span>{item.createdAt}</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                        {item.area}
                      </div>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        {item.description}
                      </p>
                      {item.photoName && (
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                          📎 {item.photoName}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About this demo */}
      <section id="about" className="section">
        <div className="container">
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 className="section-heading">{about.heading}</h2>
          <div className="panel-card" style={{ maxWidth: 820 }}>
            <ul style={{ margin: 0, paddingInlineStart: '1.25rem', color: 'var(--text-secondary)' }}>
              {about.points.map((pt, i) => (
                <li key={i} style={{ marginBottom: '0.55rem' }}>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.35rem' }}>
              <Shield size={18} color="var(--cyan)" aria-hidden="true" />
              <span>{nav.brand}</span>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
              {footer.tagline}
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#home">{nav.home}</a>
            <a href="#how-it-works">{nav.howItWorks}</a>
            <a href="#risk-map">{nav.riskMap}</a>
            <a href="#assistant">{nav.assistant}</a>
            <a href="#safety-guide">{nav.safetyGuide}</a>
            <a href="#about">{nav.about}</a>
          </nav>

          <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            {footer.copyright}
          </div>
        </div>
      </footer>
    </>
  );
};
