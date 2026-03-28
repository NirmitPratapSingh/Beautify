import { create } from 'zustand';

export type Mode = 'image' | 'code';
export type Padding = 'tight' | 'normal' | 'spacious';
export type CodeTheme = 'dark' | 'dracula' | 'nord' | 'github';
export type BackgroundType = 'gradient' | 'solid' | 'mesh' | 'transparent';
export type Orientation = 'landscape' | 'portrait' | 'square' | 'auto';
export type FrameMode = 'none' | 'window';
export type ShadowLevel = 'none' | 'soft' | 'medium' | 'dramatic';
export type BgPattern = 'none' | 'dots' | 'grid';
export type CodeFontSize = 'small' | 'medium' | 'large';

export interface GradientPreset {
  id: string;
  label: string;
  stops: string;
  preview: string[];
}

export const GRADIENT_PRESETS: GradientPreset[] = [
  { id: 'cosmic',   label: 'Cosmic',   stops: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',                 preview: ['#667eea', '#764ba2'] },
  { id: 'sunset',   label: 'Sunset',   stops: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',                 preview: ['#f5576c', '#f093fb'] },
  { id: 'ocean',    label: 'Ocean',    stops: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',                 preview: ['#2c3e50', '#3498db'] },
  { id: 'aurora',   label: 'Aurora',   stops: 'linear-gradient(135deg, #0f2027 0%, #203a43 40%, #2c5364 100%)',   preview: ['#0f2027', '#2c5364'] },
  { id: 'ember',    label: 'Ember',    stops: 'linear-gradient(135deg, #f7971e 0%, #ff6b6b 50%, #ee0979 100%)',   preview: ['#f7971e', '#ee0979'] },
  { id: 'dusk',     label: 'Dusk',     stops: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',                preview: ['#a18cd1', '#fbc2eb'] },
  { id: 'midnight', label: 'Midnight', stops: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a2e 50%, #16213e 100%)',  preview: ['#0d0d0d', '#16213e'] },
  { id: 'slate',    label: 'Slate',    stops: 'linear-gradient(160deg, #374151 0%, #6b7280 100%)',                preview: ['#374151', '#6b7280'] },
  { id: 'forest',   label: 'Forest',   stops: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',                preview: ['#134e5e', '#71b280'] },
  { id: 'candy',    label: 'Candy',    stops: 'linear-gradient(135deg, #f953c6 0%, #b91d73 100%)',                preview: ['#f953c6', '#b91d73'] },
  { id: 'citrus',   label: 'Citrus',   stops: 'linear-gradient(135deg, #f7c948 0%, #f97316 100%)',                preview: ['#f7c948', '#f97316'] },
  { id: 'ice',      label: 'Ice',      stops: 'linear-gradient(135deg, #c9d6ff 0%, #e2e2e2 100%)',                preview: ['#c9d6ff', '#e2e2e2'] },
  { id: 'spring',   label: 'Spring',   stops: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)',                preview: ['#56ab2f', '#a8e063'] },
  { id: 'neon',     label: 'Neon',     stops: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 50%, #00f2fe 100%)',  preview: ['#00f2fe', '#4facfe'] },
  { id: 'electric', label: 'Electric', stops: 'linear-gradient(135deg, #00c3ff 0%, #0062ff 50%, #6b00ff 100%)',  preview: ['#00c3ff', '#6b00ff'] },
  { id: 'galaxy',   label: 'Galaxy',   stops: 'linear-gradient(135deg, #0d001a 0%, #2e003e 50%, #1b0030 100%)',  preview: ['#0d001a', '#2e003e'] },
  { id: 'rose',     label: 'Rose',     stops: 'linear-gradient(135deg, #e91e8c 0%, #b91d73 40%, #6d1f6e 100%)',  preview: ['#e91e8c', '#6d1f6e'] },
  { id: 'dawn',     label: 'Dawn',     stops: 'linear-gradient(135deg, #f7b733 0%, #fc4a1a 40%, #c94b4b 100%)',  preview: ['#f7b733', '#c94b4b'] },
  { id: 'lush',     label: 'Lush',     stops: 'linear-gradient(135deg, #0a3d0a 0%, #1a7a1a 50%, #2db52d 100%)',  preview: ['#0a3d0a', '#2db52d'] },
  { id: 'peacock',  label: 'Peacock',  stops: 'linear-gradient(135deg, #005c97 0%, #363795 50%, #1a0533 100%)',  preview: ['#005c97', '#1a0533'] },
  { id: 'custom',   label: 'Custom',   stops: '',                                                                  preview: [] },
];

export interface ExportPresetDef {
  id: string;
  label: string;
  width: number;
  height: number | null;
  category: string;
}

export const EXPORT_PRESETS: ExportPresetDef[] = [
  { id: 'auto',               label: 'Auto (Fit Content)',      width: 0,    height: null, category: 'General' },
  { id: 'twitter-landscape',  label: 'X / Twitter Post',        width: 1200, height: 675,  category: 'Twitter / X' },
  { id: 'twitter-square',     label: 'X / Twitter Square',      width: 1080, height: 1080, category: 'Twitter / X' },
  { id: 'twitter-header',     label: 'X / Twitter Header',      width: 1500, height: 500,  category: 'Twitter / X' },
  { id: 'linkedin-post',      label: 'LinkedIn Post',           width: 1200, height: 627,  category: 'LinkedIn' },
  { id: 'linkedin-square',    label: 'LinkedIn Square',         width: 1080, height: 1080, category: 'LinkedIn' },
  { id: 'linkedin-banner',    label: 'LinkedIn Banner',         width: 1584, height: 396,  category: 'LinkedIn' },
  { id: 'instagram-square',   label: 'Instagram Square',        width: 1080, height: 1080, category: 'Instagram' },
  { id: 'instagram-portrait', label: 'Instagram Portrait',      width: 1080, height: 1350, category: 'Instagram' },
  { id: 'instagram-story',    label: 'Instagram Story / Reel', width: 1080, height: 1920, category: 'Instagram' },
  { id: 'youtube-thumb',      label: 'YouTube Thumbnail',       width: 1280, height: 720,  category: 'YouTube' },
  { id: 'youtube-banner',     label: 'YouTube Channel Art',     width: 2560, height: 1440, category: 'YouTube' },
  { id: 'reddit-post',        label: 'Reddit Post',             width: 1200, height: 630,  category: 'Reddit' },
  { id: 'reddit-tall',        label: 'Reddit Tall',             width: 1080, height: 1920, category: 'Reddit' },
  { id: 'presentation-hd',    label: 'HD Presentation',         width: 1920, height: 1080, category: 'Presentation' },
  { id: 'presentation-4k',    label: '4K Ultra HD',             width: 3840, height: 2160, category: 'Presentation' },
  { id: 'presentation-retina',label: 'Retina Display',          width: 2400, height: 1260, category: 'Presentation' },
  { id: 'custom',             label: 'Custom Size',             width: 1200, height: 675,  category: 'Custom' },
];

export function getExportDimensions(
  presetId: string, orientation: Orientation,
  customW: number, customH: number
): { width: number; height: number } | null {
  if (presetId === 'auto') return null;
  const preset = EXPORT_PRESETS.find(p => p.id === presetId);
  let w = presetId === 'custom' ? customW : (preset?.width ?? 1200);
  let h = presetId === 'custom' ? customH : (preset?.height ?? 675);
  if (orientation === 'portrait')   { [w, h] = [Math.min(w, h), Math.max(w, h)]; }
  else if (orientation === 'landscape') { [w, h] = [Math.max(w, h), Math.min(w, h)]; }
  else if (orientation === 'square')    { h = w; }
  return { width: w, height: h };
}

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

export function getGlowColor(
  background: BackgroundType,
  gradientPresetId: string,
  solidColor: string
): string {
  if (background === 'solid' || background === 'mesh') return solidColor;
  if (background === 'transparent') return '#555';
  const preset = GRADIENT_PRESETS.find(p => p.id === gradientPresetId);
  return preset?.preview[0] ?? '#667eea';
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

  shadowLevel: ShadowLevel;
  setShadowLevel: (level: ShadowLevel) => void;

  glowEffect: boolean;
  setGlowEffect: (v: boolean) => void;

  noiseTexture: boolean;
  setNoiseTexture: (v: boolean) => void;

  bgPattern: BgPattern;
  setBgPattern: (v: BgPattern) => void;

  vignette: boolean;
  setVignette: (v: boolean) => void;

  imageScale: number;
  setImageScale: (v: number) => void;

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

  codeFontSize: CodeFontSize;
  setCodeFontSize: (size: CodeFontSize) => void;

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

  gradientPresetId: 'cosmic',
  setGradientPresetId: (gradientPresetId) => set({ gradientPresetId }),

  customGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  setCustomGradient: (customGradient) => set({ customGradient }),

  solidColor: '#374151',
  setSolidColor: (solidColor) => set({ solidColor }),

  reflection: true,
  setReflection: (reflection) => set({ reflection }),

  shadowLevel: 'medium',
  setShadowLevel: (shadowLevel) => set({ shadowLevel }),

  glowEffect: true,
  setGlowEffect: (glowEffect) => set({ glowEffect }),

  noiseTexture: false,
  setNoiseTexture: (noiseTexture) => set({ noiseTexture }),

  bgPattern: 'none',
  setBgPattern: (bgPattern) => set({ bgPattern }),

  vignette: false,
  setVignette: (vignette) => set({ vignette }),

  imageScale: 100,
  setImageScale: (imageScale) => set({ imageScale }),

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

  codeFontSize: 'medium',
  setCodeFontSize: (codeFontSize) => set({ codeFontSize }),

  exportPresetId: 'auto',
  setExportPresetId: (exportPresetId) => set({ exportPresetId }),

  customWidth: 1200,
  setCustomWidth: (customWidth) => set({ customWidth }),

  customHeight: 675,
  setCustomHeight: (customHeight) => set({ customHeight }),
}));
