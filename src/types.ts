export type Language = 'en' | 'hi' | 'mr' | 'ur';

export type Theme = 'light' | 'dark';

export type RainfallScenario = 'low' | 'medium' | 'high';

export type RiskLevel = 'low' | 'moderate' | 'high';

export type RiskFilter = 'all' | RiskLevel;

export interface Hotspot {
  id: string;
  x: number;
  y: number;
  zoneType: 'drainage' | 'low-lying' | 'underpass' | 'junction';
  riskByScenario: Record<RainfallScenario, RiskLevel>;
  names: Record<Language, string>;
  explanations: Record<Language, Record<RainfallScenario, string>>;
  tips: Record<Language, string[]>;
  routesToReview: Record<Language, string>;
}

export type ReportType = 'waterlogging' | 'blocked_drain' | 'submerged_hazard' | 'other';

export interface DemoReport {
  id: string;
  type: ReportType;
  area: string;
  description: string;
  photoName?: string;
  createdAt: string;
}
