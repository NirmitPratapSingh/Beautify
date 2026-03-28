import {
  useStore, GRADIENT_PRESETS, CodeTheme, FrameMode, Orientation,
  BackgroundType, ShadowLevel, BgPattern, CodeFontSize,
} from '@/store/use-store';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Layers, Palette, Type, Code2, AlignJustify,
  Maximize2, Square, Smartphone, LayoutDashboard, Shuffle,
  Sparkles, Grid3x3, Sun, ZoomIn,
} from 'lucide-react';
import { useState } from 'react';

// ─── Types ─────────────────────────────────────────────────────────────────────
const CODE_THEMES: { id: CodeTheme; label: string; bg: string; fg: string }[] = [
  { id: 'dark',    label: 'VS Code',  bg: '#1e1e1e', fg: '#d4d4d4' },
  { id: 'dracula', label: 'Dracula',  bg: '#282a36', fg: '#f8f8f2' },
  { id: 'nord',    label: 'Nord',     bg: '#2e3440', fg: '#d8dee9' },
  { id: 'github',  label: 'GitHub',   bg: '#f6f8fa', fg: '#24292f' },
];

const LANGUAGES = [
  'typescript', 'javascript', 'python', 'java', 'go', 'rust',
  'cpp', 'css', 'html', 'bash', 'json', 'sql', 'kotlin', 'swift',
];

const BG_OPTIONS: { id: BackgroundType; label: string }[] = [
  { id: 'gradient',    label: 'Gradient' },
  { id: 'solid',       label: 'Solid'    },
  { id: 'mesh',        label: 'Mesh'     },
  { id: 'transparent', label: 'None'     },
];

const ORIENTATION_OPTIONS: { id: Orientation; icon: React.FC<any>; label: string; hint: string }[] = [
  { id: 'auto',      icon: LayoutDashboard, label: 'Auto',   hint: 'Fit'  },
  { id: 'landscape', icon: Maximize2,       label: 'Wide',   hint: '16:9' },
  { id: 'portrait',  icon: Smartphone,      label: 'Tall',   hint: '9:16' },
  { id: 'square',    icon: Square,          label: 'Square', hint: '1:1'  },
];

const FRAME_MODES: { id: FrameMode; label: string; icon: React.FC<any>; desc: string }[] = [
  { id: 'none',   label: 'Glass',  icon: Layers,       desc: 'Floating card' },
  { id: 'window', label: 'Window', icon: AlignJustify, desc: 'Browser frame' },
];

const SHADOW_LEVELS: { id: ShadowLevel; label: string }[] = [
  { id: 'none',     label: 'None'  },
  { id: 'soft',     label: 'Soft'  },
  { id: 'medium',   label: 'Lifted'},
  { id: 'dramatic', label: 'Deep'  },
];

const BG_PATTERNS: { id: BgPattern; label: string; icon: React.FC<any> }[] = [
  { id: 'none', label: 'None',  icon: Square },
  { id: 'dots', label: 'Dots',  icon: Grid3x3 },
  { id: 'grid', label: 'Grid',  icon: Grid3x3 },
];

const GRAD_PRESETS = GRADIENT_PRESETS.filter(p => p.id !== 'custom');

// ─── Helpers ───────────────────────────────────────────────────────────────────
function SectionLabel({ icon: Icon, children }: { icon: React.FC<any>; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon className="w-3 h-3 text-gray-400" />
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">{children}</span>
    </div>
  );
}

function Seg<T extends string>({
  opts, val, onChange, size = 'sm',
}: {
  opts: { id: T; label: string }[];
  val: T;
  onChange: (v: T) => void;
  size?: 'sm' | 'xs';
}) {
  return (
    <div className="flex gap-0.5 bg-gray-100 rounded-lg p-0.5">
      {opts.map(o => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'flex-1 rounded-md font-medium transition-all',
            size === 'xs' ? 'h-6 text-[9px]' : 'h-7 text-[10px]',
            val === o.id
              ? 'bg-white text-gray-900 shadow-sm border border-black/[0.07]'
              : 'text-gray-500 hover:text-gray-700',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// ─── Main Sidebar ──────────────────────────────────────────────────────────────
export function Sidebar() {
  const store = useStore();
  const [fromColor, setFromColor] = useState('#667eea');
  const [toColor, setToColor]     = useState('#764ba2');
  const [angle, setAngle]         = useState(135);

  const applyCustom = (f: string, t: string, a: number) => {
    store.setCustomGradient(`linear-gradient(${a}deg, ${f} 0%, ${t} 100%)`);
    store.setGradientPresetId('custom');
  };

  const shuffleGradient = () => {
    const others = GRAD_PRESETS.filter(p => p.id !== store.gradientPresetId);
    const pick   = others[Math.floor(Math.random() * others.length)];
    if (pick) store.setGradientPresetId(pick.id);
  };

  const activeGradientStops = store.gradientPresetId === 'custom'
    ? store.customGradient
    : GRAD_PRESETS.find(p => p.id === store.gradientPresetId)?.stops ?? '';

  return (
    <aside className="w-[260px] bg-white border-r border-gray-100 flex flex-col overflow-y-auto shrink-0">
      <div className="flex-1 px-4 pt-3 pb-10 space-y-5">

        {/* ── ORIENTATION ── */}
        <div>
          <SectionLabel icon={Maximize2}>Orientation</SectionLabel>
          <div className="grid grid-cols-4 gap-1">
            {ORIENTATION_OPTIONS.map(({ id, icon: Icon, label, hint }) => (
              <button
                key={id}
                onClick={() => store.setOrientation(id)}
                className={cn(
                  'flex flex-col items-center gap-1 py-2.5 rounded-xl border text-center transition-all',
                  store.orientation === id
                    ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-sm'
                    : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200 hover:text-gray-600',
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[8px] font-bold uppercase tracking-wide leading-none">{label}</span>
                <span className="text-[8px] text-gray-400 leading-none">{hint}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── FRAME ── */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Layers}>Frame</SectionLabel>
          <div className="flex gap-2">
            {FRAME_MODES.map(({ id, label, icon: Icon, desc }) => (
              <button
                key={id}
                onClick={() => store.setFrameMode(id)}
                className={cn(
                  'flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all',
                  store.frameMode === id
                    ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-sm'
                    : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200 hover:text-gray-600',
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase tracking-wide">{label}</span>
                <span className="text-[8px] text-gray-400">{desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── BACKGROUND ── */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Palette}>Background</SectionLabel>
          <Seg opts={BG_OPTIONS} val={store.background} onChange={v => store.setBackground(v)} />

          {/* Gradient presets */}
          {store.background === 'gradient' && (
            <div className="mt-3 space-y-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] text-gray-400 font-medium">{GRAD_PRESETS.find(p => p.id === store.gradientPresetId)?.label ?? 'Custom'}</span>
                <button
                  onClick={shuffleGradient}
                  title="Shuffle gradient"
                  className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <Shuffle className="w-3 h-3 text-gray-500" />
                </button>
              </div>

              {/* Swatch grid (5 cols) */}
              <div className="grid grid-cols-5 gap-1.5">
                {GRAD_PRESETS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => store.setGradientPresetId(p.id)}
                    title={p.label}
                    className={cn(
                      'w-full aspect-square rounded-lg border-2 transition-all hover:scale-105 relative group',
                      store.gradientPresetId === p.id
                        ? 'border-white scale-105 shadow-lg ring-2 ring-blue-400 ring-offset-1'
                        : 'border-transparent',
                    )}
                    style={{ background: p.stops }}
                  >
                    <span className="absolute inset-0 flex items-end justify-center pb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[7px] text-white/80 font-bold bg-black/30 rounded px-1">{p.label}</span>
                    </span>
                  </button>
                ))}
                {/* Custom swatch */}
                <button
                  onClick={() => applyCustom(fromColor, toColor, angle)}
                  title="Custom"
                  className={cn(
                    'w-full aspect-square rounded-lg border-2 transition-all hover:scale-105',
                    store.gradientPresetId === 'custom'
                      ? 'border-white scale-105 shadow-lg ring-2 ring-blue-400 ring-offset-1'
                      : 'border-dashed border-gray-300 hover:border-gray-400',
                  )}
                  style={{ background: store.customGradient }}
                />
              </div>

              {/* Active gradient preview strip */}
              <div
                className="h-7 rounded-xl overflow-hidden border border-black/[0.07] shadow-sm"
                style={{ background: activeGradientStops }}
              />

              {/* Custom gradient builder */}
              <div className="space-y-2.5 bg-gray-50 rounded-xl p-3">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Custom</div>
                <div className="flex gap-3">
                  <label className="flex-1 space-y-1.5 cursor-pointer">
                    <span className="text-[10px] text-gray-400">From</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-md border border-gray-200 overflow-hidden flex-shrink-0">
                        <input type="color" value={fromColor}
                          onChange={e => { setFromColor(e.target.value); applyCustom(e.target.value, toColor, angle); }}
                          className="w-9 h-9 -m-1.5 cursor-pointer"
                        />
                      </div>
                      <span className="text-[9px] font-mono text-gray-500 truncate">{fromColor}</span>
                    </div>
                  </label>
                  <label className="flex-1 space-y-1.5 cursor-pointer">
                    <span className="text-[10px] text-gray-400">To</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-md border border-gray-200 overflow-hidden flex-shrink-0">
                        <input type="color" value={toColor}
                          onChange={e => { setToColor(e.target.value); applyCustom(fromColor, e.target.value, angle); }}
                          className="w-9 h-9 -m-1.5 cursor-pointer"
                        />
                      </div>
                      <span className="text-[9px] font-mono text-gray-500 truncate">{toColor}</span>
                    </div>
                  </label>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-gray-400">Angle</span>
                    <span className="text-[10px] text-gray-400 font-mono">{angle}°</span>
                  </div>
                  <Slider value={[angle]} onValueChange={([v]) => { setAngle(v); applyCustom(fromColor, toColor, v); }} min={0} max={360} step={5} />
                </div>
              </div>
            </div>
          )}

          {/* Solid */}
          {store.background === 'solid' && (
            <div className="mt-3">
              <div className="flex items-center gap-1.5 flex-wrap">
                {['#0d0d0d','#1e293b','#374151','#1a1a2e','#0c4a6e','#065f46','#4a044e','#7c2d12','#1c1917','#f8fafc','#ffffff'].map(c => (
                  <button key={c} onClick={() => store.setSolidColor(c)}
                    className={cn('w-7 h-7 rounded-full border-2 transition-all hover:scale-105',
                      store.solidColor === c ? 'border-blue-500 scale-110 shadow-md' : 'border-transparent'
                    )}
                    style={{ backgroundColor: c, boxShadow: ['#f8fafc','#ffffff'].includes(c) ? 'inset 0 0 0 1px #d1d5db' : undefined }}
                  />
                ))}
                <label className="w-7 h-7 rounded-full border-2 border-dashed border-gray-300 cursor-pointer overflow-hidden relative hover:scale-105 transition-all">
                  <input type="color" value={store.solidColor} onChange={e => store.setSolidColor(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <div className="w-full h-full" style={{ backgroundColor: store.solidColor }} />
                </label>
              </div>
            </div>
          )}

          {/* Mesh */}
          {store.background === 'mesh' && (
            <div className="mt-3">
              <div className="text-[10px] text-gray-400 mb-2">Accent Color</div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {['#a855f7','#3b82f6','#ec4899','#10b981','#f59e0b','#ef4444','#06b6d4','#84cc16','#f97316'].map(c => (
                  <button key={c} onClick={() => store.setSolidColor(c)}
                    className={cn('w-7 h-7 rounded-full border-2 transition-all hover:scale-105',
                      store.solidColor === c ? 'border-gray-800 scale-110 shadow-md' : 'border-transparent'
                    )}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Background pattern overlay */}
          {store.background !== 'transparent' && (
            <div className="mt-3">
              <div className="text-[10px] text-gray-400 mb-1.5">Pattern Overlay</div>
              <Seg
                opts={[{id:'none',label:'None'},{id:'dots',label:'Dots'},{id:'grid',label:'Grid'}] as any}
                val={store.bgPattern}
                onChange={v => store.setBgPattern(v as BgPattern)}
                size="xs"
              />
            </div>
          )}
        </div>

        {/* ── EFFECTS ── */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Sparkles}>Effects</SectionLabel>
          <div className="space-y-3">
            {/* Shadow level */}
            <div>
              <span className="text-[10px] text-gray-500 block mb-1.5">Shadow</span>
              <Seg opts={SHADOW_LEVELS} val={store.shadowLevel} onChange={v => store.setShadowLevel(v)} size="xs" />
            </div>

            {/* Toggle row */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="glow" className="text-[10px] text-gray-500 cursor-pointer flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 inline-block" />
                  Colored Glow
                </Label>
                <Switch id="glow" checked={store.glowEffect} onCheckedChange={store.setGlowEffect} />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="noise" className="text-[10px] text-gray-500 cursor-pointer">Grain Texture</Label>
                <Switch id="noise" checked={store.noiseTexture} onCheckedChange={store.setNoiseTexture} />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="vign" className="text-[10px] text-gray-500 cursor-pointer">Vignette</Label>
                <Switch id="vign" checked={store.vignette} onCheckedChange={store.setVignette} />
              </div>
            </div>
          </div>
        </div>

        {/* ── APPEARANCE ── */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Sun}>Appearance</SectionLabel>
          <div className="space-y-3">
            <div>
              <span className="text-[10px] text-gray-500 block mb-1.5">Padding</span>
              <Seg
                opts={[{id:'tight',label:'Tight'},{id:'normal',label:'Normal'},{id:'spacious',label:'Spacious'}] as any}
                val={store.padding}
                onChange={v => store.setPadding(v as any)}
                size="xs"
              />
            </div>

            {store.frameMode !== 'window' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] text-gray-500">Corner Radius</span>
                  <span className="text-[10px] text-gray-400 font-mono">{store.borderRadius}px</span>
                </div>
                <Slider value={[store.borderRadius]} onValueChange={([v]) => store.setBorderRadius(v)} min={0} max={40} step={1} />
              </div>
            )}

            {/* Image scale (only when image is loaded in image mode) */}
            {store.mode === 'image' && store.image && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <Label htmlFor="imgscale" className="text-[10px] text-gray-500 flex items-center gap-1.5">
                    <ZoomIn className="w-3 h-3 text-gray-400" />
                    Image Scale
                  </Label>
                  <span className="text-[10px] text-gray-400 font-mono">{store.imageScale}%</span>
                </div>
                <Slider
                  id="imgscale"
                  value={[store.imageScale]}
                  onValueChange={([v]) => store.setImageScale(v)}
                  min={50}
                  max={150}
                  step={2}
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <Label htmlFor="refl" className="text-[10px] text-gray-500 cursor-pointer">Gloss Reflection</Label>
              <Switch id="refl" checked={store.reflection} onCheckedChange={store.setReflection} />
            </div>
          </div>
        </div>

        {/* ── CODE SETTINGS ── */}
        {store.mode === 'code' && (
          <div className="border-t border-gray-50 pt-4">
            <SectionLabel icon={Code2}>Code</SectionLabel>
            <div className="space-y-3">
              <div>
                <span className="text-[10px] text-gray-500 block mb-1">Language</span>
                <select
                  value={store.language}
                  onChange={e => store.setLanguage(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 capitalize"
                >
                  {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>

              <div>
                <span className="text-[10px] text-gray-500 block mb-1.5">Theme</span>
                <div className="grid grid-cols-4 gap-1">
                  {CODE_THEMES.map(t => (
                    <button
                      key={t.id}
                      onClick={() => store.setCodeTheme(t.id)}
                      className={cn(
                        'py-1.5 rounded-lg border text-[8px] font-bold transition-all',
                        store.codeTheme === t.id ? 'ring-2 ring-blue-400 ring-offset-1' : 'hover:ring-1 hover:ring-gray-300',
                      )}
                      style={{ background: t.bg, color: t.fg }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] text-gray-500 block mb-1.5">Font Size</span>
                <Seg
                  opts={[{id:'small',label:'S'},{id:'medium',label:'M'},{id:'large',label:'L'}] as any}
                  val={store.codeFontSize}
                  onChange={v => store.setCodeFontSize(v as CodeFontSize)}
                  size="xs"
                />
              </div>

              <div>
                <span className="text-[10px] text-gray-500 block mb-1">Window Title</span>
                <input
                  type="text"
                  value={store.titleBar}
                  onChange={e => store.setTitleBar(e.target.value)}
                  placeholder="filename.ts"
                  className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="linenos" className="text-[10px] text-gray-500 cursor-pointer">Line Numbers</Label>
                  <Switch id="linenos" checked={store.lineNumbers} onCheckedChange={store.setLineNumbers} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="winctrl" className="text-[10px] text-gray-500 cursor-pointer">Window Controls</Label>
                  <Switch id="winctrl" checked={store.windowControls} onCheckedChange={store.setWindowControls} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── WATERMARK ── */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Type}>Watermark</SectionLabel>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="wm" className="text-[10px] text-gray-500 cursor-pointer">Show Watermark</Label>
              <Switch id="wm" checked={store.watermark} onCheckedChange={store.setWatermark} />
            </div>
            {store.watermark && (
              <input
                type="text"
                value={store.watermarkText}
                onChange={e => store.setWatermarkText(e.target.value)}
                placeholder="@yourhandle"
                className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            )}
          </div>
        </div>

      </div>
    </aside>
  );
}
