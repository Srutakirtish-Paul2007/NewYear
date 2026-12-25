export type ThemePreset = "midnight" | "rose" | "aurora" | "velvet" | "lavender";
export type FontPreset = "editorial" | "romance" | "poetic";
export type HeroLayout = "split" | "centered";
export type SurfaceStyle = "glass" | "velvet" | "silk";
export type FireworkMode = "mixed" | "hearts" | "gold";
export type FrameStyle = "arch" | "polaroid" | "circle";
export type PortraitMode = "dotted" | "blend" | "photo" | "moon";
export type DotDensity = "fine" | "balanced" | "dreamy";
export type DotPalette = "starlight-gold" | "rose-constellation" | "true-color-glow";

export type BollywoodSongId =
  | "kaun-tujhe"
  | "midnight-medley"
  | "raabta"
  | "tum-hi-ho"
  | "pehla-nasha"
  | "tera-ban-jaunga"
  | "kal-ho-naa-ho"
  | "kesariya";

export interface MusicConfig {
  defaultSong: BollywoodSongId;
  autoCycle: boolean;
  customAudioUrl?: string;
  customAudioTitle?: string;
}

export interface DottedProjectionSettings {
  mode: PortraitMode;
  density: DotDensity;
  dotLevel: number; // 1 (Dreamy) to 5 (Ultra Crisp)
  palette: DotPalette;
  useMlModel: boolean;
  interactiveRipple: boolean;
  photoOpacityInBlend: number;
}

export interface SectionVisibility {
  countdown: boolean;
  letter: boolean;
  reasons: boolean;
  memories: boolean;
  wish: boolean;
}

export interface DesignConfig {
  theme: ThemePreset;
  customAccent: string;
  customAccent2: string;
  fontStyle: FontPreset;
  heroLayout: HeroLayout;
  surfaceStyle: SurfaceStyle;
  fireworkMode: FireworkMode;
  floatingPetals: boolean;
  showEnvelope: boolean;
  sections: SectionVisibility;
}

export interface ReasonCardItem {
  title: string;
  text: string;
}

export interface TeaseStepItem {
  message: string;
  buttonLabel: string;
  negativeLabel: string;
}

export interface NegativeConvinceStep {
  message: string;
  acceptLabel: string;
  rejectLabel: string;
}

export interface PleaStageConfig {
  message: string;
  acceptLabel: string;
  rejectLabel: string;
  rejectTeaseNote: string;
}

export interface TeaseGateConfig {
  enabled: boolean;
  promptTitle: string;
  steps: TeaseStepItem[];
  negativeSteps: NegativeConvinceStep[];
  pleaStage: PleaStageConfig;
  caughtYouTitle: string;
  caughtYouMessage: string;
}

export interface MemoryPhotoItem {
  image: string;
  icon: string;
  date: string;
  caption: string;
  focus?: string;
  featured?: boolean;
}

export interface GiftConfig {
  configRevision: number;
  herName: string;
  yourName: string;
  targetDate: string;
  heroEyebrow: string;
  heroSubtitle: string;
  heroPhoto: string;
  alternatePhotos: string[];
  frameStyle: FrameStyle;
  photoFocus: string;
  portraitCaption: string;
  dotted: DottedProjectionSettings;
  music?: MusicConfig;
  design: DesignConfig;
  teaseGate: TeaseGateConfig;
  letterHeading: string;
  letterBody: string;
  letterClosing: string;
  reasons: ReasonCardItem[];
  memories: MemoryPhotoItem[];
}
