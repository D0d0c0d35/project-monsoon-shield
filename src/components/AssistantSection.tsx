import React, { useState } from 'react';
import { Bot, Send, Info } from 'lucide-react';
import { Hotspot, Language, RainfallScenario } from '../types';
import { TranslationContent } from '../data/translations';

interface AssistantSectionProps {
  t: TranslationContent['assistant'];
  mapT: TranslationContent['map'];
  language: Language;
  hotspots: Hotspot[];
  selectedHotspotId: string;
  onSelectHotspot: (id: string) => void;
  scenario: RainfallScenario;
  onScenarioChange: (s: RainfallScenario) => void;
}

export const AssistantSection: React.FC<AssistantSectionProps> = ({
  t,
  mapT,
  language,
  hotspots,
  selectedHotspotId,
  onSelectHotspot,
  scenario,
  onScenarioChange,
}) => {
  const [questionInput, setQuestionInput] = useState('');
  const [error, setError] = useState('');
  const [lastQueryType, setLastQueryType] = useState<
    'watchOut' | 'prepare' | 'higherRisk' | 'custom' | 'outOfScope'
  >('watchOut');

  const selectedHotspot =
    hotspots.find((h) => h.id === selectedHotspotId) || hotspots[0];
  const risk = selectedHotspot.riskByScenario[scenario];

  const higherRiskAreas = hotspots
    .filter((h) => h.riskByScenario[scenario] === 'high')
    .map((h) => h.names[language]);

  const moderateAreas = hotspots
    .filter((h) => h.riskByScenario[scenario] === 'moderate')
    .map((h) => h.names[language]);

  const handleQuickQuestion = (type: 'watchOut' | 'prepare' | 'higherRisk') => {
    setError('');
    setLastQueryType(type);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = questionInput.trim();
    if (!trimmed) {
      setError(t.emptyInputError);
      return;
    }
    setError('');
    const lower = trimmed.toLowerCase();

    const isRelevant =
      lower.includes('risk') ||
      lower.includes('rain') ||
      lower.includes('flood') ||
      lower.includes('water') ||
      lower.includes('drain') ||
      lower.includes('prepare') ||
      lower.includes('route') ||
      lower.includes('watch') ||
      lower.includes('area') ||
      lower.includes('jabalpur') ||
      lower.includes('بارش') ||
      lower.includes('خطر') ||
      lower.includes('बारिश') ||
      lower.includes('पाऊस') ||
      lower.includes('धोका') ||
      lower.includes('जोखिम');

    if (!isRelevant) {
      setLastQueryType('outOfScope');
      return;
    }

    if (lower.includes('higher') || lower.includes('which') || lower.includes('अधिक') || lower.includes('जास्त') || lower.includes('زیادہ')) {
      setLastQueryType('higherRisk');
    } else if (lower.includes('prepare') || lower.includes('तैयारी') || lower.includes('तयारी') || lower.includes('تیاری')) {
      setLastQueryType('prepare');
    } else {
      setLastQueryType('watchOut');
    }
  };

  const renderResponseBody = () => {
    if (lastQueryType === 'outOfScope') {
      return <p style={{ margin: '0 0 0.75rem' }}>{t.outOfScope}</p>;
    }

    if (lastQueryType === 'higherRisk') {
      const list =
        higherRiskAreas.length > 0
          ? higherRiskAreas
          : moderateAreas.length > 0
          ? moderateAreas
          : [selectedHotspot.names[language]];

      return (
        <>
          <p style={{ margin: '0 0 0.75rem' }}>
            <strong>{mapT.scenarios[scenario]}:</strong> {list.join(' · ')}
          </p>
          <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.35rem' }}>
            {t.safetyStepsTitle}:
          </div>
          <ul style={{ margin: '0 0 0.75rem', paddingInlineStart: '1.2rem' }}>
            {selectedHotspot.tips[language].map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </>
      );
    }

    if (lastQueryType === 'prepare') {
      return (
        <>
          <p style={{ margin: '0 0 0.75rem' }}>
            {selectedHotspot.names[language]} ({mapT.riskLabels[risk]}):{' '}
            {selectedHotspot.explanations[language][scenario]}
          </p>
          <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.35rem' }}>
            {t.safetyStepsTitle}:
          </div>
          <ul style={{ margin: '0 0 0.75rem', paddingInlineStart: '1.2rem' }}>
            {selectedHotspot.tips[language].map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </>
      );
    }

    // Default: watchOut
    return (
      <>
        <p style={{ margin: '0 0 0.75rem' }}>
          {selectedHotspot.explanations[language][scenario]}
        </p>
        <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.35rem' }}>
          {t.safetyStepsTitle}:
        </div>
        <ul style={{ margin: '0 0 0.75rem', paddingInlineStart: '1.2rem' }}>
          {selectedHotspot.tips[language].map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </>
    );
  };

  return (
    <section id="assistant" className="section">
      <div className="container">
        <span className="eyebrow">{t.eyebrow}</span>
        <h2 className="section-heading">{t.heading}</h2>

        <div className="demo-banner" role="status">
          <Bot size={16} aria-hidden="true" />
          <span>{t.badge}</span>
        </div>

        <div className="assistant-box">
          <div className="assistant-controls">
            <div className="form-field">
              <label htmlFor="assistant-area" className="form-label">
                {t.areaLabel}
              </label>
              <select
                id="assistant-area"
                className="form-select"
                value={selectedHotspotId}
                onChange={(e) => onSelectHotspot(e.target.value)}
              >
                {hotspots.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.names[language]}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="assistant-scenario" className="form-label">
                {t.scenarioLabel}
              </label>
              <select
                id="assistant-scenario"
                className="form-select"
                value={scenario}
                onChange={(e) => onScenarioChange(e.target.value as RainfallScenario)}
              >
                <option value="low">{mapT.scenarios.low}</option>
                <option value="medium">{mapT.scenarios.medium}</option>
                <option value="high">{mapT.scenarios.high}</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <div className="form-label" style={{ marginBottom: '0.45rem' }}>
              {t.quickLabel}:
            </div>
            <div className="control-group">
              <button
                type="button"
                className="pill-btn"
                onClick={() => handleQuickQuestion('watchOut')}
              >
                {t.quickQuestions.watchOut}
              </button>
              <button
                type="button"
                className="pill-btn"
                onClick={() => handleQuickQuestion('prepare')}
              >
                {t.quickQuestions.prepare}
              </button>
              <button
                type="button"
                className="pill-btn"
                onClick={() => handleQuickQuestion('higherRisk')}
              >
                {t.quickQuestions.higherRisk}
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <label htmlFor="assistant-input" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>
                {t.inputPlaceholder}
              </label>
              <input
                id="assistant-input"
                type="text"
                className="form-input"
                style={{ flex: '1 1 260px' }}
                placeholder={t.inputPlaceholder}
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <Send size={16} aria-hidden="true" />
                {t.submitBtn}
              </button>
            </div>
            {error && (
              <div className="error-text" role="alert">
                {error}
              </div>
            )}
          </form>

          <div className="assistant-response" aria-live="polite">
            <div
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                color: 'var(--violet)',
                marginBottom: '0.5rem',
              }}
            >
              {t.basedOnPrefix} {mapT.scenarios[scenario]} {t.scenarioWord} ·{' '}
              {t.areaWord} {selectedHotspot.names[language]}
            </div>
            {renderResponseBody()}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '0.6rem',
              }}
            >
              <Info size={14} aria-hidden="true" />
              <span>{t.officialReminder}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
