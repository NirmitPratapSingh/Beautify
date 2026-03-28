import {
  useStore, GRADIENT_PRESETS, CodeTheme, FrameMode, Orientation, BackgroundType,
} from '@/store/use-store';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Layers, Palette, Type, Code2, AlignJustify,
  Maximize2, Square, Smartphone, LayoutDashboard,
} from 'lucide-react';
import { useState } from 'react';

const CODE_THEMES: { id: CodeTheme; label: string; bg: string; fg: string }[] = [
  { id: 'dark',    label: 'VS Code',  bg: '#1e1e1e', fg: '#d4d4d4' },
  { id: 'dracula', label: 'Dracula',  bg: '#282a36', fg: '#f8f8f2' },
  { id: 'nord',    label: 'Nord',     bg: '#2e3440', fg: '#d8dee9' },
  { id: 'github',  label: 'GitHub',   bg: '#f6f8fa', fg: '#24292f' },
];

const LANGUAGES = [
  'typescript', 'javascript', 'python', 'java', 'go', 'rust',
  'cpp', 'css', 'html', 'bash', 'json', 'sql', 'kotlin',
];

const BG_OPTIONS: { id: BackgroundType; label: string }[] = [
  { id: 'gradient',    label: 'Gradient' },
  { id: 'solid',       label: 'Solid'    },
  { id: 'mesh',        label: 'Mesh'     },
  { id: 'transparent', label: 'None'     },
];

const ORIENTATION_OPTIONS: { id: Orientation; icon: React.FC<any>; label: string; hint: string }[] = [
  { id: 'auto',      icon: LayoutDashboard, label: 'Auto',      hint: 'Fit'  },
  { id: 'landscape', icon: Maximize2,       label: 'Wide',      hint: '16:9' },
  { id: 'portrait',  icon: Smartphone,      label: 'Tall',      hint: '9:16' },
  { id: 'square',    icon: Square,          label: 'Square',    hint: '1:1'  },
];

const FRAME_MODES: { id: FrameMode; label: string; icon: React.FC<any>; desc: string }[] = [
  { id: 'none',   label: 'Glass',   icon: Layers,       desc: 'Floating card' },
  { id: 'window', label: 'Window',  icon: AlignJustify, desc: 'Browser frame' },
];

// Gradient presets (exclude 'custom')
const GRAD_PRESETS = GRADIENT_PRESETS.filter(p => p.id !== 'custom');

function SectionLabel({ icon: Icon, children }: { icon: React.FC<any>; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon className="w-3 h-3 text-gray-400" />
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">{children}</span>
    </div>
  );
}

function Seg<T extends string>({ opts, val, onChange, compact }: { opts: { id: T; label: string }[]; val: T; onChange: (v: T) => void; compact?: boolean }) {
  return (
    <div className="flex gap-0.5 bg-gray-100 rounded-lg p-1">
      {opts.map(o => (
        <button key={o.id} onClick={() => onChange(o.id)}
          className={cn('flex-1 rounded-md font-medium transition-all', compact ? 'h-6 text-[10px]' : 'h-7 text-[11px]',
            val === o.id ? 'bg-white text-gray-900 shadow-sm border border-black/[0.07]' : 'text-gray-500 hover:text-gray-700'
          )}
        >{o.label}</button>
      ))}
    </div>
  );
}

export function Sidebar() {
  const store = useStore();
  const [fromColor, setFromColor] = useState('#667eea');
  const [toColor, setToColor]   = useState('#764ba2');
  const [angle, setAngle]       = useState(135);

  const applyCustomGrad = (f: string, t: string, a: number) => {
    store.setCustomGradient(`linear-gradient(${a}deg, ${f} 0%, ${t} 100%)`);
    store.setGradientPresetId('custom');
  };

  return (
    <aside className="w-[256px] bg-white border-r border-gray-100 flex flex-col overflow-y-auto shrink-0">
      <div className="flex-1 px-4 pt-3 pb-8 space-y-5">

        {/* Orientation */}
        <div>
          <SectionLabel icon={Maximize2}>Orientation</SectionLabel>
          <div className="grid grid-cols-4 gap-1">
            {ORIENTATION_OPTIONS.map(({ id, icon: Icon, label, hint }) => (
              <button key={id} onClick={() => store.setOrientation(id)}
                className={cn('flex flex-col items-center gap-1 py-2.5 rounded-xl border text-center transition-all',
                  store.orientation === id
                    ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-sm'
                    : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200 hover:text-gray-600'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[8px] font-bold uppercase tracking-wide leading-none">{label}</span>
                <span className="text-[8px] text-gray-400 leading-none">{hint}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Frame */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Layers}>Frame</SectionLabel>
          <div className="flex gap-2">
            {FRAME_MODES.map(({ id, label, icon: Icon, desc }) => (
              <button key={id} onClick={() => store.setFrameMode(id)}
                className={cn('flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all',
                  store.frameMode === id
                    ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-sm'
                    : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200 hover:text-gray-600'
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase tracking-wide">{label}</span>
                <span className="text-[8px] text-gray-400">{desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Background */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Palette}>Background</SectionLabel>
          <Seg opts={BG_OPTIONS} val={store.background} onChange={v => store.setBackground(v)} />

          {store.background === 'gradient' && (
            <div className="mt-3 space-y-3">
              {/* Preset swatches */}
              <div className="grid grid-cols-7 gap-1.5">
                {GRAD_PRESETS.map(p => (
                  <button key={p.id} onClick={() => store.setGradientPresetId(p.id)} title={p.label}
                    className={cn('w-full aspect-square rounded-lg border-2 transition-all hover:scale-105',
                      store.gradientPresetId === p.id ? 'border-white scale-110 shadow-lg ring-2 ring-blue-400 ring-offset-1' : 'border-transparent'
                    )}
                    style={{ background: p.stops }}
                  />
                ))}
                {/* Custom swatch */}
                <button onClick={() => applyCustomGrad(fromColor, toColor, angle)} title="Custom"
                  className={cn('w-full aspect-square rounded-lg border-2 transition-all hover:scale-105',
                    store.gradientPresetId === 'custom' ? 'border-white scale-110 shadow-lg ring-2 ring-blue-400 ring-offset-1' : 'border-dashed border-gray-300'
                  )}
                  style={{ background: store.customGradient || `linear-gradient(135deg, ${fromColor}, ${toColor})` }}
                />
              </div>

              {/* Preview strip */}
              <div className="h-6 rounded-lg overflow-hidden border border-black/[0.07] shadow-sm"
                style={{ background: store.gradientPresetId === 'custom' ? store.customGradient : (GRAD_PRESETS.find(p => p.id === store.gradientPresetId)?.stops ?? '') }}
              />

              {/* Custom builder */}
              <div className="space-y-2.5 bg-gray-50 rounded-xl p-3">
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Custom</div>
                <div className="flex gap-3">
                  <label className="flex-1 space-y-1 cursor-pointer">
                    <span className="text-[10px] text-gray-400">From</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-md border border-gray-200 overflow-hidden flex-shrink-0">
                        <input type="color" value={fromColor}
                          onChange={e => { setFromColor(e.target.value); applyCustomGrad(e.target.value, toColor, angle); }}
                          className="w-9 h-9 -m-1.5 cursor-pointer"
                        />
                      </div>
                      <span className="text-[9px] font-mono text-gray-500 truncate">{fromColor}</span>
                    </div>
                  </label>
                  <label className="flex-1 space-y-1 cursor-pointer">
                    <span className="text-[10px] text-gray-400">To</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-md border border-gray-200 overflow-hidden flex-shrink-0">
                        <input type="color" value={toColor}
                          onChange={e => { setToColor(e.target.value); applyCustomGrad(fromColor, e.target.value, angle); }}
                          className="w-9 h-9 -m-1.5 cursor-pointer"
                        />
                      </div>
                      <span className="text-[9px] font-mono text-gray-500 truncate">{toColor}</span>
                    </div>
                  </label>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-400">Angle</span>
                    <span className="text-[10px] text-gray-400 font-mono">{angle}°</span>
                  </div>
                  <Slider value={[angle]} onValueChange={([v]) => { setAngle(v); applyCustomGrad(fromColor, toColor, v); }} min={0} max={360} step={5} />
                </div>
              </div>
            </div>
          )}

          {store.background === 'solid' && (
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                {['#0d0d0d','#1e293b','#374151','#1a1a2e','#0c4a6e','#065f46','#4a044e','#7c2d12','#1c1917','#f8fafc'].map(c => (
                  <button key={c} onClick={() => store.setSolidColor(c)}
                    className={cn('w-7 h-7 rounded-full border-2 transition-all', store.solidColor === c ? 'border-blue-500 scale-110 shadow-md' : 'border-transparent hover:scale-105')}
                    style={{ backgroundColor: c, boxShadow: c === '#f8fafc' ? 'inset 0 0 0 1px #d1d5db' : undefined }}
                  />
                ))}
                <label className="w-7 h-7 rounded-full border-2 border-dashed border-gray-300 cursor-pointer overflow-hidden relative hover:scale-105 transition-all">
                  <input type="color" value={store.solidColor} onChange={e => store.setSolidColor(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <div className="w-full h-full" style={{ backgroundColor: store.solidColor }} />
                </label>
              </div>
            </div>
          )}

          {store.background === 'mesh' && (
            <div className="mt-3">
              <div className="text-[10px] text-gray-400 mb-2">Accent Color</div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {['#a855f7','#3b82f6','#ec4899','#10b981','#f59e0b','#ef4444','#06b6d4','#84cc16'].map(c => (
                  <button key={c} onClick={() => store.setSolidColor(c)}
                    className={cn('w-7 h-7 rounded-full border-2 transition-all', store.solidColor === c ? 'border-gray-800 scale-110' : 'border-transparent hover:scale-105')}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Appearance */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Layers}>Appearance</SectionLabel>
          <div className="space-y-3">
            <div>
              <span className="text-[10px] text-gray-500 block mb-1.5">Padding</span>
              <Seg opts={[{id:'tight',label:'Tight'},{id:'normal',label:'Normal'},{id:'spacious',label:'Spacious'}] as any} val={store.padding} onChange={v => store.setPadding(v as any)} compact />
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
            <div className="flex items-center justify-between">
              <Label htmlFor="refl" className="text-[10px] text-gray-500 cursor-pointer">Gloss Reflection</Label>
              <Switch id="refl" checked={store.reflection} onCheckedChange={store.setReflection} />
            </div>
          </div>
        </div>

        {/* Code settings */}
        {store.mode === 'code' && (
          <div className="border-t border-gray-50 pt-4">
            <SectionLabel icon={Code2}>Code</SectionLabel>
            <div className="space-y-3">
              <div>
                <span className="text-[10px] text-gray-500 block mb-1">Language</span>
                <select value={store.language} onChange={e => store.setLanguage(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 capitalize">
                  {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 block mb-1.5">Theme</span>
                <div className="grid grid-cols-4 gap-1">
                  {CODE_THEMES.map(t => (
                    <button key={t.id} onClick={() => store.setCodeTheme(t.id)}
                      className={cn('py-1.5 rounded-lg border text-[8px] font-bold transition-all', store.codeTheme === t.id ? 'ring-2 ring-blue-400 ring-offset-1' : 'hover:ring-1 hover:ring-gray-300')}
                      style={{ background: t.bg, color: t.fg }}
                    >{t.label}</button>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 block mb-1">Window Title</span>
                <input type="text" value={store.titleBar} onChange={e => store.setTitleBar(e.target.value)} placeholder="filename.ts"
                  className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400" />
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

        {/* Watermark */}
        <div className="border-t border-gray-50 pt-4">
          <SectionLabel icon={Type}>Watermark</SectionLabel>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="wm" className="text-[10px] text-gray-500 cursor-pointer">Show Watermark</Label>
              <Switch id="wm" checked={store.watermark} onCheckedChange={store.setWatermark} />
            </div>
            {store.watermark && (
              <input type="text" value={store.watermarkText} onChange={e => store.setWatermarkText(e.target.value)} placeholder="@yourhandle"
                className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400" />
            )}
          </div>
        </div>

      </div>
    </aside>
  );
}
