import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  MapPin,
  Route,
  Info,
} from 'lucide-react';
import {
  Hotspot,
  Language,
  RainfallScenario,
  RiskFilter,
  RiskLevel,
} from '../types';
import { TranslationContent } from '../data/translations';

interface RiskMapDashboardProps {
  t: TranslationContent['map'];
  language: Language;
  hotspots: Hotspot[];
  scenario: RainfallScenario;
  onScenarioChange: (s: RainfallScenario) => void;
  riskFilter: RiskFilter;
  onRiskFilterChange: (f: RiskFilter) => void;
  selectedHotspotId: string;
  onSelectHotspot: (id: string) => void;
  onResetDemo: () => void;
}

const RiskIcon: React.FC<{ level: RiskLevel; size?: number }> = ({
  level,
  size = 14,
}) => {
  if (level === 'high') return <AlertTriangle size={size} aria-hidden="true" />;
  if (level === 'moderate') return <AlertCircle size={size} aria-hidden="true" />;
  return <CheckCircle2 size={size} aria-hidden="true" />;
};

export const RiskMapDashboard: React.FC<RiskMapDashboardProps> = ({
  t,
  language,
  hotspots,
  scenario,
  onScenarioChange,
  riskFilter,
  onRiskFilterChange,
  selectedHotspotId,
  onSelectHotspot,
  onResetDemo,
}) => {
  const filteredHotspots = hotspots.filter((h) => {
    if (riskFilter === 'all') return true;
    return h.riskByScenario[scenario] === riskFilter;
  });

  const selectedHotspot =
    hotspots.find((h) => h.id === selectedHotspotId) || hotspots[0];
  const selectedRisk = selectedHotspot.riskByScenario[scenario];

  const areasToCheck = hotspots.filter(
    (h) => h.riskByScenario[scenario] !== 'low'
  );

  return (
    <section id="risk-map" className="section section-surface">
      <div className="container">
        <span className="eyebrow">{t.eyebrow}</span>
        <h2 className="section-heading">{t.heading}</h2>

        <div className="demo-banner" role="status">
          <Info size={16} aria-hidden="true" />
          <span>{t.demoBanner}</span>
        </div>

        <div className="controls-bar">
          <div className="control-group" role="group" aria-label={t.scenarioLabel}>
            <span className="control-label">{t.scenarioLabel}:</span>
            {(['low', 'medium', 'high'] as RainfallScenario[]).map((s) => (
              <button
                key={s}
                type="button"
                className={`pill-btn ${scenario === s ? 'active' : ''}`}
                onClick={() => onScenarioChange(s)}
                aria-pressed={scenario === s}
              >
                {t.scenarios[s]}
              </button>
            ))}
          </div>

          <div className="control-group" role="group" aria-label={t.filterLabel}>
            <span className="control-label">{t.filterLabel}:</span>
            {(['all', 'low', 'moderate', 'high'] as RiskFilter[]).map((f) => (
              <button
                key={f}
                type="button"
                className={`pill-btn ${riskFilter === f ? 'active' : ''}`}
                onClick={() => onRiskFilterChange(f)}
                aria-pressed={riskFilter === f}
              >
                {t.filters[f]}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-outline"
            onClick={onResetDemo}
          >
            <RotateCcw size={15} aria-hidden="true" />
            {t.resetBtn}
          </button>
        </div>

        <div className="dashboard-grid">
          <div className="map-card">
            <div
              className="map-canvas"
              role="region"
              aria-label="Interactive sample Jabalpur risk map"
            >
              <svg
                viewBox="0 0 800 500"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                style={{ display: 'block' }}
              >
                {/* Subtle Narmada River-inspired curve */}
                <path
                  d="M -20 430 Q 220 390 420 440 T 820 410 L 820 520 L -20 520 Z"
                  fill="var(--map-river)"
                />
                {/* Arterial sample roads */}
                <path
                  d="M 40 240 L 760 240 M 380 30 L 380 460 M 140 90 L 660 390 M 180 380 L 640 110"
                  stroke="var(--map-road)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 40 240 L 760 240 M 380 30 L 380 460"
                  stroke="var(--border-subtle)"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                  fill="none"
                />
              </svg>

              {filteredHotspots.length === 0 ? (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    textAlign: 'center',
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t.noHotspotsMatch}
                </div>
              ) : (
                filteredHotspots.map((hotspot) => {
                  const risk = hotspot.riskByScenario[scenario];
                  const isSelected = hotspot.id === selectedHotspot.id;
                  return (
                    <button
                      key={hotspot.id}
                      type="button"
                      className={`hotspot-pin risk-${risk} ${
                        isSelected ? 'selected' : ''
                      }`}
                      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                      onClick={() => onSelectHotspot(hotspot.id)}
                      aria-pressed={isSelected}
                      aria-label={`${hotspot.names[language]} — ${t.riskLabels[risk]}`}
                    >
                      <RiskIcon level={risk} size={13} />
                      <span>{t.riskLabels[risk]}</span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="legend-row">
              <div className="legend-items" aria-label={t.legendTitle}>
                <span style={{ fontWeight: 700 }}>{t.legendTitle}:</span>
                <span className="risk-badge low">
                  <RiskIcon level="low" />
                  {t.riskLabels.low}
                </span>
                <span className="risk-badge moderate">
                  <RiskIcon level="moderate" />
                  {t.riskLabels.moderate}
                </span>
                <span className="risk-badge high">
                  <RiskIcon level="high" />
                  {t.riskLabels.high}
                </span>
              </div>
              <span>{t.illustrativeNote}</span>
            </div>
          </div>

          <div className="side-stack">
            <div className="panel-card">
              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.05rem', fontWeight: 700 }}>
                {t.summaryTitle}
              </h3>
              <div className="summary-stats">
                <div className="stat-box">
                  <div className="stat-val">{hotspots.length}</div>
                  <div className="stat-lbl">{t.summaryHotspots}</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">{areasToCheck.length}</div>
                  <div className="stat-lbl">{t.summaryAreasToCheck}</div>
                </div>
                <div className="stat-box">
                  <div className="stat-val">{areasToCheck.length}</div>
                  <div className="stat-lbl">{t.summaryRoutesToReview}</div>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {t.summaryIllustrative}
              </p>
            </div>

            <div className="panel-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--cyan)' }}>
                  {t.detailTitle}
                </span>
                <span className={`risk-badge ${selectedRisk}`}>
                  <RiskIcon level={selectedRisk} />
                  {t.riskLabels[selectedRisk]}
                </span>
              </div>
              <h3 style={{ margin: '0 0 0.6rem', fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={18} color="var(--violet)" aria-hidden="true" />
                {selectedHotspot.names[language]}
              </h3>
              <p style={{ margin: '0 0 0.9rem', fontSize: '0.93rem', color: 'var(--text-secondary)' }}>
                {selectedHotspot.explanations[language][scenario]}
              </p>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Route size={15} color="var(--violet)" aria-hidden="true" />
                {t.detailRouteLabel}:
              </div>
              <p style={{ margin: '0 0 0.9rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {selectedHotspot.routesToReview[language]}
              </p>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                {t.detailTipsLabel}:
              </div>
              <ul style={{ margin: 0, paddingInlineStart: '1.2rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {selectedHotspot.tips[language].map((tip, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
