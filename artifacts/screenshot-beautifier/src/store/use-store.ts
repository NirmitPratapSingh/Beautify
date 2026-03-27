import { create } from 'zustand';

export type Mode = 'image' | 'code';
export type Padding = 'tight' | 'normal' | 'spacious';
export type CodeTheme = 'dark' | 'dracula' | 'nord' | 'github';
export type BackgroundType = 'glow' | 'mesh' | 'solid' | 'transparent';
export type BackgroundPreset = 'amber' | 'purple' | 'blue' | 'rose' | 'emerald' | 'custom';
export type Orientation = 'landscape' | 'portrait' | 'square' | 'auto';
export type FrameMode = 'none' | 'macbook' | 'window';

export interface ExportPresetDef {
  id: string;
  label: string;
  width: number;
  height: number | null;
  category: string;
}

export const EXPORT_PRESETS: ExportPresetDef[] = [
  { id: 'auto', label: 'Auto (Fit Content)', width: 0, height: null, category: 'General' },
  { id: 'twitter-landscape', label: 'X / Twitter Post', width: 1200, height: 675, category: 'Twitter / X' },
  { id: 'twitter-square', label: 'X / Twitter Square', width: 1080, height: 1080, category: 'Twitter / X' },
  { id: 'twitter-header', label: 'X / Twitter Header', width: 1500, height: 500, category: 'Twitter / X' },
  { id: 'linkedin-post', label: 'LinkedIn Post', width: 1200, height: 627, category: 'LinkedIn' },
  { id: 'linkedin-square', label: 'LinkedIn Square', width: 1080, height: 1080, category: 'LinkedIn' },
  { id: 'linkedin-banner', label: 'LinkedIn Banner', width: 1584, height: 396, category: 'LinkedIn' },
  { id: 'instagram-square', label: 'Instagram Square', width: 1080, height: 1080, category: 'Instagram' },
  { id: 'instagram-portrait', label: 'Instagram Portrait', width: 1080, height: 1350, category: 'Instagram' },
  { id: 'instagram-story', label: 'Instagram Story / Reel', width: 1080, height: 1920, category: 'Instagram' },
  { id: 'youtube-thumb', label: 'YouTube Thumbnail', width: 1280, height: 720, category: 'YouTube' },
  { id: 'youtube-banner', label: 'YouTube Channel Art', width: 2560, height: 1440, category: 'YouTube' },
  { id: 'reddit-post', label: 'Reddit Post', width: 1200, height: 630, category: 'Reddit' },
  { id: 'reddit-tall', label: 'Reddit Tall', width: 1080, height: 1920, category: 'Reddit' },
  { id: 'presentation-hd', label: 'HD Presentation', width: 1920, height: 1080, category: 'Presentation' },
  { id: 'presentation-4k', label: '4K Ultra HD', width: 3840, height: 2160, category: 'Presentation' },
  { id: 'presentation-retina', label: 'Retina Display', width: 2400, height: 1260, category: 'Presentation' },
  { id: 'custom', label: 'Custom Size', width: 1200, height: 675, category: 'Custom' },
];

export const PRESET_COLORS: Record<BackgroundPreset, string> = {
  amber: '#f59e0b',
  purple: '#a855f7',
  blue: '#3b82f6',
  rose: '#f43f5e',
  emerald: '#10b981',
  custom: '#ffffff',
};

interface BeautifierState {
  mode: Mode;
  setMode: (mode: Mode) => void;

  image: string | null;
  setImage: (image: string | null) => void;

  code: string;
  setCode: (code: string) => void;

  language: string;
  setLanguage: (lang: string) => void;

  orientation: Orientation;
  setOrientation: (o: Orientation) => void;

  frameMode: FrameMode;
  setFrameMode: (m: FrameMode) => void;

  padding: Padding;
  setPadding: (padding: Padding) => void;

  borderRadius: number;
  setBorderRadius: (radius: number) => void;

  glowColor: string;
  setGlowColor: (color: string) => void;

  glowIntensity: number;
  setGlowIntensity: (intensity: number) => void;

  glowSpread: number;
  setGlowSpread: (spread: number) => void;

  reflection: boolean;
  setReflection: (reflection: boolean) => void;

  watermark: boolean;
  setWatermark: (watermark: boolean) => void;

  watermarkText: string;
  setWatermarkText: (text: string) => void;

  lineNumbers: boolean;
  setLineNumbers: (show: boolean) => void;

  windowControls: boolean;
  setWindowControls: (show: boolean) => void;

  titleBar: string;
  setTitleBar: (title: string) => void;

  codeTheme: CodeTheme;
  setCodeTheme: (theme: CodeTheme) => void;

  background: BackgroundType;
  setBackground: (bg: BackgroundType) => void;

  backgroundPreset: BackgroundPreset;
  setBackgroundPreset: (preset: BackgroundPreset) => void;

  exportPresetId: string;
  setExportPresetId: (id: string) => void;

  customWidth: number;
  setCustomWidth: (w: number) => void;

  customHeight: number;
  setCustomHeight: (h: number) => void;
}

export const useStore = create<BeautifierState>((set) => ({
  mode: 'image',
  setMode: (mode) => set({ mode }),

  image: null,
  setImage: (image) => set({ image }),

  code: `function fibonacci(n: number): number {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\n// First 10 Fibonacci numbers\nconst results = Array.from(\n  { length: 10 },\n  (_, i) => fibonacci(i)\n);\n\nconsole.log(results);\n// Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`,
  setCode: (code) => set({ code }),

  language: 'typescript',
  setLanguage: (language) => set({ language }),

  orientation: 'landscape',
  setOrientation: (orientation) => set({ orientation }),

  frameMode: 'none',
  setFrameMode: (frameMode) => set({ frameMode }),

  padding: 'normal',
  setPadding: (padding) => set({ padding }),

  borderRadius: 16,
  setBorderRadius: (borderRadius) => set({ borderRadius }),

  glowColor: PRESET_COLORS.purple,
  setGlowColor: (glowColor) => set({ glowColor, backgroundPreset: 'custom' }),

  glowIntensity: 0.55,
  setGlowIntensity: (glowIntensity) => set({ glowIntensity }),

  glowSpread: 130,
  setGlowSpread: (glowSpread) => set({ glowSpread }),

  reflection: true,
  setReflection: (reflection) => set({ reflection }),

  watermark: false,
  setWatermark: (watermark) => set({ watermark }),

  watermarkText: '@yourhandle',
  setWatermarkText: (watermarkText) => set({ watermarkText }),

  lineNumbers: true,
  setLineNumbers: (lineNumbers) => set({ lineNumbers }),

  windowControls: true,
  setWindowControls: (windowControls) => set({ windowControls }),

  titleBar: 'fibonacci.ts',
  setTitleBar: (titleBar) => set({ titleBar }),

  codeTheme: 'dracula',
  setCodeTheme: (codeTheme) => set({ codeTheme }),

  background: 'glow',
  setBackground: (background) => set({ background }),

  backgroundPreset: 'purple',
  setBackgroundPreset: (preset) =>
    set((state) => ({
      backgroundPreset: preset,
      glowColor: preset !== 'custom' ? PRESET_COLORS[preset] : state.glowColor,
    })),

  exportPresetId: 'auto',
  setExportPresetId: (exportPresetId) => set({ exportPresetId }),

  customWidth: 1200,
  setCustomWidth: (customWidth) => set({ customWidth }),

  customHeight: 675,
  setCustomHeight: (customHeight) => set({ customHeight }),
}));
