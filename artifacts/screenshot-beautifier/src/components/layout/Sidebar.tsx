import {
  useStore, GRADIENT_PRESETS, CodeTheme, FrameMode, Orientation, BackgroundType,
} from '@/store/use-store';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Layers, Palette, Type, Code2, Monitor, AlignJustify,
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
  { id: 'gradient',     label: 'Gradient' },
  { id: 'solid',        label: 'Solid' },
  { id: 'mesh',         label: 'Mesh' },
  { id: 'transparent',  label: 'None' },
];

const ORIENTATION_OPTIONS: { id: Orientation; icon: React.FC<any>; label: string; hint: string }[] = [
  { id: 'auto',      icon: LayoutDashboard, label: 'Auto',      hint: 'Fit' },
  { id: 'landscape', icon: Maximize2,       label: 'Landscape', hint: '16:9' },
  { id: 'portrait',  icon: Smartphone,      label: 'Portrait',  hint: '9:16' },
  { id: 'square',    icon: Square,          label: 'Square',    hint: '1:1' },
];

const FRAME_MODES: { id: FrameMode; label: string; icon: React.FC<any> }[] = [
  { id: 'none',    label: 'Glass',   icon: Layers },
  { id: 'macbook', label: 'MacBook', icon: Monitor },
  { id: 'window',  label: 'Browser', icon: AlignJustify },
];

function SectionHeader({ icon: Icon, label }: { icon: React.FC<any>; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-3 pt-1">
      <Icon className="w-3.5 h-3.5 text-gray-400" />
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function SegmentedControl<T extends string>({
  options, value, onChange, size = 'sm',
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  size?: 'sm' | 'xs';
}) {
  return (
    <div className="flex gap-0.5 bg-gray-100 rounded-lg p-1">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'flex-1 rounded-md transition-all font-medium',
            size === 'sm' ? 'h-7 text-xs' : 'h-6 text-[10px]',
            value === o.id
              ? 'bg-white text-gray-900 shadow-sm border border-black/[0.06]'
              : 'text-gray-500 hover:text-gray-700'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Sidebar() {
  const store = useStore();
  const [customGradFrom, setCustomGradFrom] = useState('#667eea');
  const [customGradTo, setCustomGradTo] = useState('#764ba2');
  const [gradientAngle, setGradientAngle] = useState(135);

  const updateCustomGradient = (from: string, to: string, angle: number) => {
    const grad = `linear-gradient(${angle}deg, ${from} 0%, ${to} 100%)`;
    store.setCustomGradient(grad);
    store.setGradientPresetId('custom');
  };

  return (
    <aside className="w-[260px] bg-white border-r border-gray-100 flex flex-col overflow-y-auto shrink-0 text-sm">
      <div className="flex-1 px-4 pb-6 pt-3 space-y-5 divide-y divide-gray-50">

        {/* Orientation */}
        <div>
          <SectionHeader icon={Maximize2} label="Orientation" />
          <div className="grid grid-cols-4 gap-1.5">
            {ORIENTATION_OPTIONS.map(({ id, icon: Icon, label, hint }) => (
              <button
                key={id}
                onClick={() => store.setOrientation(id)}
                className={cn(
                  'flex flex-col items-center gap-1 py-2 rounded-xl border text-[9px] font-bold uppercase tracking-wider transition-all',
                  store.orientation === id
                    ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-sm'
                    : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200 hover:text-gray-600'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
                <span className="opacity-60">{hint}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Frame */}
        <div className="pt-4">
          <SectionHeader icon={Layers} label="Frame" />
          <div className="flex gap-1.5">
            {FRAME_MODES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => store.setFrameMode(id)}
                className={cn(
                  'flex-1 flex flex-col items-center gap-1.5 py-2.5 rounded-xl text-[10px] border transition-all font-bold uppercase tracking-wider',
                  store.frameMode === id
                    ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-sm'
                    : 'bg-gray-50 border-transparent text-gray-400 hover:border-gray-200 hover:text-gray-600'
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Background */}
        <div className="pt-4">
          <SectionHeader icon={Palette} label="Background" />
          <SegmentedControl
            options={BG_OPTIONS}
            value={store.background}
            onChange={(v) => store.setBackground(v)}
          />

          {store.background === 'gradient' && (
            <div className="mt-3 space-y-3">
              {/* Gradient preset grid */}
              <div className="grid grid-cols-7 gap-1.5">
                {GRADIENT_PRESETS.filter(p => p.id !== 'custom').map((p) => (
                  <button
                    key={p.id}
                    onClick={() => store.setGradientPresetId(p.id)}
                    title={p.label}
                    className={cn(
                      'w-full aspect-square rounded-lg border-2 transition-all',
                      store.gradientPresetId === p.id
                        ? 'border-gray-800 scale-110 shadow-md'
                        : 'border-transparent hover:scale-105 hover:border-gray-300'
                    )}
                    style={{ background: p.stops }}
                  />
                ))}
                {/* Custom gradient */}
                <button
                  onClick={() => {
                    updateCustomGradient(customGradFrom, customGradTo, gradientAngle);
                  }}
                  title="Custom"
                  className={cn(
                    'w-full aspect-square rounded-lg border-2 transition-all overflow-hidden relative',
                    store.gradientPresetId === 'custom'
                      ? 'border-gray-800 scale-110 shadow-md'
                      : 'border-dashed border-gray-300 hover:scale-105'
                  )}
                  style={{ background: store.customGradient || 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)' }}
                />
              </div>

              {/* Custom gradient builder */}
              <div className="space-y-2">
                <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Custom Gradient</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <span className="text-[10px] text-gray-400 block mb-1">From</span>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <div className="w-7 h-7 rounded-lg border border-gray-200 overflow-hidden flex-shrink-0">
                        <input type="color" value={customGradFrom}
                          onChange={e => { setCustomGradFrom(e.target.value); updateCustomGradient(e.target.value, customGradTo, gradientAngle); }}
                          className="w-10 h-10 -m-1 cursor-pointer"
                        />
                      </div>
                      <span className="text-[10px] font-mono text-gray-500">{customGradFrom}</span>
                    </label>
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] text-gray-400 block mb-1">To</span>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <div className="w-7 h-7 rounded-lg border border-gray-200 overflow-hidden flex-shrink-0">
                        <input type="color" value={customGradTo}
                          onChange={e => { setCustomGradTo(e.target.value); updateCustomGradient(customGradFrom, e.target.value, gradientAngle); }}
                          className="w-10 h-10 -m-1 cursor-pointer"
                        />
                      </div>
                      <span className="text-[10px] font-mono text-gray-500">{customGradTo}</span>
                    </label>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-400 font-medium">Angle</span>
                    <span className="text-[10px] text-gray-400 font-mono">{gradientAngle}°</span>
                  </div>
                  <Slider value={[gradientAngle]} onValueChange={([v]) => { setGradientAngle(v); updateCustomGradient(customGradFrom, customGradTo, v); }} min={0} max={360} step={5} />
                </div>
              </div>
            </div>
          )}

          {store.background === 'solid' && (
            <div className="mt-3">
              <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-2">Color</div>
              <div className="flex items-center gap-2 flex-wrap">
                {['#374151','#1e293b','#0d0d0d','#1a1a2e','#065f46','#7c3aed','#be123c','#b45309','#0369a1','#ffffff'].map(c => (
                  <button key={c} onClick={() => store.setSolidColor(c)}
                    className={cn('w-7 h-7 rounded-full border-2 transition-all', store.solidColor === c ? 'border-gray-800 scale-110' : 'border-transparent hover:scale-105')}
                    style={{ backgroundColor: c, boxShadow: c === '#ffffff' ? 'inset 0 0 0 1px #d1d5db' : undefined }}
                  />
                ))}
                <label className={cn('w-7 h-7 rounded-full border-2 cursor-pointer overflow-hidden transition-all relative flex-shrink-0')} title="Custom color">
                  <input type="color" value={store.solidColor} onChange={e => store.setSolidColor(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <div className="w-full h-full" style={{ backgroundColor: store.solidColor }} />
                </label>
              </div>
            </div>
          )}

          {store.background === 'mesh' && (
            <div className="mt-3">
              <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-2">Accent Color</div>
              <div className="flex items-center gap-2 flex-wrap">
                {['#a855f7','#3b82f6','#ec4899','#10b981','#f59e0b','#ef4444'].map(c => (
                  <button key={c} onClick={() => store.setSolidColor(c)}
                    className={cn('w-7 h-7 rounded-full border-2 transition-all', store.solidColor === c ? 'border-gray-800 scale-110' : 'border-transparent hover:scale-105')}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Frame appearance */}
        {store.frameMode !== 'macbook' && (
          <div className="pt-4">
            <SectionHeader icon={Layers} label="Appearance" />
            <div className="space-y-3">
              <div>
                <span className="text-[10px] text-gray-500 font-medium block mb-1.5">Padding</span>
                <SegmentedControl
                  options={[
                    { id: 'tight', label: 'Tight' },
                    { id: 'normal', label: 'Normal' },
                    { id: 'spacious', label: 'Spacious' },
                  ]}
                  value={store.padding}
                  onChange={(v) => store.setPadding(v as any)}
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] text-gray-500 font-medium">Corner Radius</span>
                  <span className="text-[10px] text-gray-400 font-mono">{store.borderRadius}px</span>
                </div>
                <Slider value={[store.borderRadius]} onValueChange={([v]) => store.setBorderRadius(v)} min={0} max={40} step={1} />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="reflection-sw" className="text-[10px] text-gray-500 font-medium cursor-pointer">Gloss Reflection</Label>
                <Switch id="reflection-sw" checked={store.reflection} onCheckedChange={store.setReflection} />
              </div>
            </div>
          </div>
        )}

        {/* Code settings */}
        {store.mode === 'code' && (
          <div className="pt-4">
            <SectionHeader icon={Code2} label="Code" />
            <div className="space-y-3">
              <div>
                <span className="text-[10px] text-gray-500 font-medium block mb-1.5">Language</span>
                <select
                  value={store.language}
                  onChange={e => store.setLanguage(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 capitalize"
                >
                  {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-medium block mb-1.5">Theme</span>
                <div className="grid grid-cols-4 gap-1">
                  {CODE_THEMES.map(t => (
                    <button key={t.id} onClick={() => store.setCodeTheme(t.id)}
                      className={cn('py-2 rounded-lg border text-[8px] font-bold transition-all', store.codeTheme === t.id ? 'ring-1 ring-blue-400 border-blue-300' : 'border-gray-200 hover:border-gray-300')}
                      style={{ background: t.bg, color: t.fg }}
                    >{t.label}</button>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-medium block mb-1">Window Title</span>
                <input type="text" value={store.titleBar} onChange={e => store.setTitleBar(e.target.value)} placeholder="filename.ts"
                  className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="linenos-sw" className="text-[10px] text-gray-500 font-medium cursor-pointer">Line Numbers</Label>
                  <Switch id="linenos-sw" checked={store.lineNumbers} onCheckedChange={store.setLineNumbers} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="wc-sw" className="text-[10px] text-gray-500 font-medium cursor-pointer">Window Controls</Label>
                  <Switch id="wc-sw" checked={store.windowControls} onCheckedChange={store.setWindowControls} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Watermark */}
        <div className="pt-4">
          <SectionHeader icon={Type} label="Watermark" />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="watermark-sw" className="text-[10px] text-gray-500 font-medium cursor-pointer">Show Watermark</Label>
              <Switch id="watermark-sw" checked={store.watermark} onCheckedChange={store.setWatermark} />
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
