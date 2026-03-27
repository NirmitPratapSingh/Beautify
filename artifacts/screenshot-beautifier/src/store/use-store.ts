import { create } from 'zustand';

export type Mode = 'image' | 'code';
export type Padding = 'tight' | 'normal' | 'spacious';
export type CodeTheme = 'dark' | 'dracula' | 'nord' | 'github';
export type BackgroundType = 'gradient' | 'solid' | 'mesh' | 'transparent';
export type Orientation = 'landscape' | 'portrait' | 'square' | 'auto';
export type FrameMode = 'none' | 'macbook' | 'window';

export interface GradientPreset {
  id: string;
  label: string;
  stops: string;      // full CSS value for background
  preview: string[];  // 2-3 colors for swatch preview
}

export const GRADIENT_PRESETS: GradientPreset[] = [
  { id: 'cosmic',   label: 'Cosmic',   stops: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',                 preview: ['#667eea', '#764ba2'] },
  { id: 'sunset',   label: 'Sunset',   stops: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',                 preview: ['#f5576c', '#f093fb'] },
  { id: 'ocean',    label: 'Ocean',    stops: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',                  preview: ['#2c3e50', '#3498db'] },
  { id: 'aurora',   label: 'Aurora',   stops: 'linear-gradient(135deg, #0f2027 0%, #203a43 40%, #2c5364 100%)',    preview: ['#0f2027', '#2c5364'] },
  { id: 'ember',    label: 'Ember',    stops: 'linear-gradient(135deg, #f7971e 0%, #ff6b6b 50%, #ee0979 100%)',    preview: ['#f7971e', '#ee0979'] },
  { id: 'dusk',     label: 'Dusk',     stops: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',                 preview: ['#a18cd1', '#fbc2eb'] },
  { id: 'midnight', label: 'Midnight', stops: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 50%, #16213e 100%)',   preview: ['#0d0d0d', '#16213e'] },
  { id: 'slate',    label: 'Slate',    stops: 'linear-gradient(160deg, #374151 0%, #6b7280 100%)',                  preview: ['#374151', '#6b7280'] },
  { id: 'forest',   label: 'Forest',   stops: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',                 preview: ['#134e5e', '#71b280'] },
  { id: 'candy',    label: 'Candy',    stops: 'linear-gradient(135deg, #f953c6 0%, #b91d73 100%)',                 preview: ['#f953c6', '#b91d73'] },
  { id: 'citrus',   label: 'Citrus',   stops: 'linear-gradient(135deg, #f7c948 0%, #f97316 100%)',                 preview: ['#f7c948', '#f97316'] },
  { id: 'ice',      label: 'Ice',      stops: 'linear-gradient(135deg, #c9d6ff 0%, #e2e2e2 100%)',                 preview: ['#c9d6ff', '#e2e2e2'] },
  { id: 'spring',   label: 'Spring',   stops: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)',                 preview: ['#56ab2f', '#a8e063'] },
  { id: 'neon',     label: 'Neon',     stops: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 50%, #00f2fe 100%)',   preview: ['#00f2fe', '#4facfe'] },
  { id: 'custom',   label: 'Custom',   stops: '',                                                                   preview: [] },
];

export interface ExportPresetDef {
  id: string;
  label: string;
  width: number;
  height: number | null;
  category: string;
}

export const EXPORT_PRESETS: ExportPresetDef[] = [
  { id: 'auto',               label: 'Auto (Fit Content)',       width: 0,    height: null, category: 'General' },
  { id: 'twitter-landscape',  label: 'X / Twitter Post',         width: 1200, height: 675,  category: 'Twitter / X' },
  { id: 'twitter-square',     label: 'X / Twitter Square',       width: 1080, height: 1080, category: 'Twitter / X' },
  { id: 'twitter-header',     label: 'X / Twitter Header',       width: 1500, height: 500,  category: 'Twitter / X' },
  { id: 'linkedin-post',      label: 'LinkedIn Post',            width: 1200, height: 627,  category: 'LinkedIn' },
  { id: 'linkedin-square',    label: 'LinkedIn Square',          width: 1080, height: 1080, category: 'LinkedIn' },
  { id: 'linkedin-banner',    label: 'LinkedIn Banner',          width: 1584, height: 396,  category: 'LinkedIn' },
  { id: 'instagram-square',   label: 'Instagram Square',         width: 1080, height: 1080, category: 'Instagram' },
  { id: 'instagram-portrait', label: 'Instagram Portrait',       width: 1080, height: 1350, category: 'Instagram' },
  { id: 'instagram-story',    label: 'Instagram Story / Reel',  width: 1080, height: 1920, category: 'Instagram' },
  { id: 'youtube-thumb',      label: 'YouTube Thumbnail',        width: 1280, height: 720,  category: 'YouTube' },
  { id: 'youtube-banner',     label: 'YouTube Channel Art',      width: 2560, height: 1440, category: 'YouTube' },
  { id: 'reddit-post',        label: 'Reddit Post',              width: 1200, height: 630,  category: 'Reddit' },
  { id: 'reddit-tall',        label: 'Reddit Tall',              width: 1080, height: 1920, category: 'Reddit' },
  { id: 'presentation-hd',    label: 'HD Presentation',          width: 1920, height: 1080, category: 'Presentation' },
  { id: 'presentation-4k',    label: '4K Ultra HD',              width: 3840, height: 2160, category: 'Presentation' },
  { id: 'presentation-retina',label: 'Retina Display',           width: 2400, height: 1260, category: 'Presentation' },
  { id: 'custom',             label: 'Custom Size',              width: 1200, height: 675,  category: 'Custom' },
];

/** Compute the final export w/h after applying orientation override */
export function getExportDimensions(
  presetId: string, orientation: Orientation,
  customW: number, customH: number
): { width: number; height: number } | null {
  if (presetId === 'auto') return null;
  const preset = EXPORT_PRESETS.find(p => p.id === presetId);
  let w = presetId === 'custom' ? customW : (preset?.width ?? 1200);
  let h = presetId === 'custom' ? customH : (preset?.height ?? 675);
  if (orientation === 'portrait')  { [w, h] = [Math.min(w, h), Math.max(w, h)]; }
  else if (orientation === 'landscape') { [w, h] = [Math.max(w, h), Math.min(w, h)]; }
  else if (orientation === 'square') { h = w; }
  return { width: w, height: h };
}

/** Get the CSS aspect-ratio string for the canvas preview */
export function getCanvasAspectRatio(
  presetId: string, orientation: Orientation,
  customW: number, customH: number
): string {
  if (presetId === 'auto') {
    if (orientation === 'portrait') return '9 / 16';
    if (orientation === 'square')   return '1 / 1';
    return '16 / 9';
  }
  const dims = getExportDimensions(presetId, orientation, customW, customH);
  if (!dims) return '16 / 9';
  return `${dims.width} / ${dims.height}`;
}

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

  background: BackgroundType;
  setBackground: (bg: BackgroundType) => void;

  gradientPresetId: string;
  setGradientPresetId: (id: string) => void;

  customGradient: string;
  setCustomGradient: (v: string) => void;

  solidColor: string;
  setSolidColor: (color: string) => void;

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

  orientation: 'auto',
  setOrientation: (orientation) => set({ orientation }),

  frameMode: 'none',
  setFrameMode: (frameMode) => set({ frameMode }),

  padding: 'normal',
  setPadding: (padding) => set({ padding }),

  borderRadius: 16,
  setBorderRadius: (borderRadius) => set({ borderRadius }),

  background: 'gradient',
  setBackground: (background) => set({ background }),

  gradientPresetId: 'slate',
  setGradientPresetId: (gradientPresetId) => set({ gradientPresetId }),

  customGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  setCustomGradient: (customGradient) => set({ customGradient }),

  solidColor: '#374151',
  setSolidColor: (solidColor) => set({ solidColor }),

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

  codeTheme: 'dark',
  setCodeTheme: (codeTheme) => set({ codeTheme }),

  exportPresetId: 'auto',
  setExportPresetId: (exportPresetId) => set({ exportPresetId }),

  customWidth: 1200,
  setCustomWidth: (customWidth) => set({ customWidth }),

  customHeight: 675,
  setCustomHeight: (customHeight) => set({ customHeight }),
}));
