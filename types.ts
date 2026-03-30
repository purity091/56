
export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  backgroundImage?: string;
  bgOpacity?: number;
  bgScale?: number;
  logo?: string;
  titleSize?: number;
  subtitleSize?: number;
}

export interface ThemeConfig {
  id: string;
  name: string;
  primaryColor: string;
  accentColor: string;
  bgGradient: string;
  textColor: string;
  secondaryTextColor: string;
  badgeBg: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  EXPORTING = 'EXPORTING',
  ERROR = 'ERROR'
}
