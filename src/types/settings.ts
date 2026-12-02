export type GlassPresetId =
  | "soft-shoji"
  | "crystal-clear"
  | "deep-frosted"
  | "solid-washi"
  | "custom";

export type CornerStyle = "sharp" | "classic" | "soft";
export type ShadowDepth = "flat" | "subtle" | "elevated";
export type AccentTheme = "shu" | "aizome" | "matcha" | "kintsugi";
export type JpTextSize = "compact" | "standard" | "large" | "xlarge";

export interface AppSettings {
  glassPreset: GlassPresetId;
  glassBlur: number;
  glassOpacity: number;
  glassBorderOpacity: number;
  glassSaturation: number;
  cornerStyle: CornerStyle;
  shadowDepth: ShadowDepth;
  showBgImage: boolean;
  bgVisibility: number;
  bgBlur: number;
  bgWashOpacity: number;
  accentTheme: AccentTheme;
  showRomaji: boolean;
  jpTextSize: JpTextSize;
  reducedMotion: boolean;
}

export interface GlassPreset {
  id: Exclude<GlassPresetId, "custom">;
  name: string;
  jpName: string;
  description: string;
  values: Pick<
    AppSettings,
    | "glassBlur"
    | "glassOpacity"
    | "glassBorderOpacity"
    | "glassSaturation"
    | "shadowDepth"
  >;
}

export type MainCorePalette = "mocha" | "indigo" | "matcha";
export type MainCoreGlow = "blue" | "violet" | "teal" | "amber";
export type MainCoreDensity = "compact" | "comfortable" | "spacious";

export interface MainCoreSettings {
  palette: MainCorePalette;
  glowColor: MainCoreGlow;
  washiTexture: boolean;
  cardDensity: MainCoreDensity;
  speechRate: number;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  glassPreset: "soft-shoji",
  glassBlur: 12,
  glassOpacity: 62,
  glassBorderOpacity: 56,
  glassSaturation: 115,
  cornerStyle: "classic",
  shadowDepth: "subtle",
  showBgImage: true,
  bgVisibility: 72,
  bgBlur: 0,
  bgWashOpacity: 22,
  accentTheme: "shu",
  showRomaji: true,
  jpTextSize: "standard",
  reducedMotion: false,
};

export const GLASS_PRESETS: GlassPreset[] = [
  {
    id: "soft-shoji",
    name: "Soft Shoji",
    jpName: "障子",
    description: "Balanced frosted glass with warm washi legibility",
    values: {
      glassBlur: 12,
      glassOpacity: 62,
      glassBorderOpacity: 56,
      glassSaturation: 115,
      shadowDepth: "subtle",
    },
  },
  {
    id: "crystal-clear",
    name: "Crystal Clear",
    jpName: "硝子",
    description: "Ultra-transparent glass highlighting the sakura backdrop",
    values: {
      glassBlur: 6,
      glassOpacity: 36,
      glassBorderOpacity: 74,
      glassSaturation: 132,
      shadowDepth: "subtle",
    },
  },
  {
    id: "deep-frosted",
    name: "Deep Frosted",
    jpName: "霧氷",
    description: "Thick privacy blur with rich vivid backdrop bloom",
    values: {
      glassBlur: 22,
      glassOpacity: 72,
      glassBorderOpacity: 64,
      glassSaturation: 145,
      shadowDepth: "elevated",
    },
  },
  {
    id: "solid-washi",
    name: "Solid Washi",
    jpName: "和紙",
    description: "Classic paper feel with minimal transparency & blur",
    values: {
      glassBlur: 0,
      glassOpacity: 94,
      glassBorderOpacity: 40,
      glassSaturation: 100,
      shadowDepth: "flat",
    },
  },
];
