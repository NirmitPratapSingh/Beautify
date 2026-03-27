import { useStore, PRESET_COLORS, BackgroundPreset, CodeTheme, FrameMode, Orientation } from '@/store/use-store';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Layers, Palette, Type, Code2, Monitor, AlignJustify,
  Maximize2, Square, Smartphone, LayoutDashboard,
} from 'lucide-react';
import { useState } from 'react';

const CODE_THEMES: { id: CodeTheme; label: string; preview: string }[] = [
  { id: 'dark', label: 'VS Code', preview: '#1e1e1e' },
  { id: 'dracula', label: 'Dracula', preview: '#282a36' },
  { id: 'nord', label: 'Nord', preview: '#2e3440' },
  { id: 'github', label: 'GitHub', preview: '#f6f8fa' },
];

const LANGUAGES = [
  'typescript', 'javascript', 'python', 'java', 'go', 'rust',
  'cpp', 'css', 'html', 'bash', 'json', 'sql', 'kotlin',
];

const BG_OPTIONS = [
  { id: 'glow', label: 'Glow' },
  { id: 'mesh', label: 'Mesh' },
  { id: 'solid', label: 'Solid' },
  { id: 'transparent', label: 'None' },
] as const;

const ORIENTATION_OPTIONS: { id: Orientation; icon: React.FC<any>; label: string; hint: string }[] = [
  { id: 'landscape', icon: Maximize2, label: 'Landscape', hint: '16:9' },
  { id: 'portrait', icon: Smartphone, label: 'Portrait', hint: '9:16' },
  { id: 'square', icon: Square, label: 'Square', hint: '1:1' },
  { id: 'auto', icon: LayoutDashboard, label: 'Auto', hint: 'Fit' },
];

const FRAME_MODES: { id: FrameMode; label: string; icon: React.FC<any> }[] = [
  { id: 'none', label: 'Glass', icon: Layers },
  { id: 'macbook', label: 'MacBook', icon: Monitor },
  { id: 'window', label: 'Browser', icon: AlignJustify },
];

const PRESET_DOTS: { id: BackgroundPreset; color: string }[] = [
  { id: 'amber', color: PRESET_COLORS.amber },
  { id: 'purple', color: PRESET_COLORS.purple },
  { id: 'blue', color: PRESET_COLORS.blue },
  { id: 'rose', color: PRESET_COLORS.rose },
  { id: 'emerald', color: PRESET_COLORS.emerald },
];

function SectionHeader({ icon: Icon, label }: { icon: React.FC<any>; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <Icon className="w-3.5 h-3.5 text-gray-400" />
      <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "flex-1 h-7 text-xs font-medium rounded-md transition-all",
            value === o.id
              ? "bg-white text-gray-900 shadow-sm border border-black/[0.06]"
              : "text-gray-500 hover:text-gray-700"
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
  const [customColor, setCustomColor] = useState(store.glowColor);

  return (
    <aside className="w-[264px] bg-white border-r border-gray-100 flex flex-col overflow-y-auto shrink-0">
      <div className="flex-1 p-4 space-y-6">

        {/* Orientation */}
        <div>
          <SectionHeader icon={Maximize2} label="Orientation" />
          <div className="grid grid-cols-4 gap-1.5">
            {ORIENTATION_OPTIONS.map(({ id, icon: Icon, label, hint }) => (
              <button
                key={id}
                onClick={() => store.setOrientation(id)}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 rounded-xl text-xs font-medium border transition-all",
                  store.orientation === id
                    ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm"
                    : "bg-gray-50 border-transparent text-gray-500 hover:border-gray-200 hover:text-gray-700"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[9px] font-semibold leading-none">{label}</span>
                <span className="text-[8px] text-gray-400 leading-none">{hint}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Frame */}
        <div>
          <SectionHeader icon={Layers} label="Frame" />
          <div className="flex gap-1.5">
            {FRAME_MODES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => store.setFrameMode(id)}
                className={cn(
                  "flex-1 flex flex-col items-center gap-1.5 py-2.5 rounded-xl text-xs border transition-all font-medium",
                  store.frameMode === id
                    ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm"
                    : "bg-gray-50 border-transparent text-gray-500 hover:border-gray-200 hover:text-gray-700"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[9px] font-semibold">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Background */}
        <div>
          <SectionHeader icon={Palette} label="Background" />
          <SegmentedControl
            options={BG_OPTIONS as any}
            value={store.background}
            onChange={(v) => store.setBackground(v as any)}
          />
          {store.background !== 'transparent' && (
            <div className="mt-3 space-y-3">
              <div className="flex items-center gap-2">
                {PRESET_DOTS.map(({ id, color }) => (
                  <button
                    key={id}
                    onClick={() => store.setBackgroundPreset(id)}
                    className={cn(
                      "w-7 h-7 rounded-full border-2 transition-all flex-shrink-0",
                      store.backgroundPreset === id
                        ? "border-gray-800 scale-110 shadow-sm"
                        : "border-transparent hover:scale-105"
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
                <label
                  className={cn(
                    "w-7 h-7 rounded-full border-2 cursor-pointer overflow-hidden transition-all relative flex-shrink-0",
                    store.backgroundPreset === 'custom'
                      ? "border-gray-800 scale-110 shadow-sm"
                      : "border-dashed border-gray-300 hover:scale-105"
                  )}
                  title="Custom color"
                >
                  <input
                    type="color"
                    value={customColor}
                    onChange={(e) => {
                      setCustomColor(e.target.value);
                      store.setGlowColor(e.target.value);
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="w-full h-full" style={{ backgroundColor: customColor }} />
                </label>
              </div>

              {store.background === 'glow' && (
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] text-gray-500 font-medium">Intensity</span>
                      <span className="text-[11px] text-gray-400 font-mono">{Math.round(store.glowIntensity * 100)}%</span>
                    </div>
                    <Slider
                      value={[store.glowIntensity * 100]}
                      onValueChange={([v]) => store.setGlowIntensity(v / 100)}
                      min={10} max={100} step={1}
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] text-gray-500 font-medium">Spread</span>
                      <span className="text-[11px] text-gray-400 font-mono">{store.glowSpread}px</span>
                    </div>
                    <Slider
                      value={[store.glowSpread]}
                      onValueChange={([v]) => store.setGlowSpread(v)}
                      min={40} max={220} step={1}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Frame appearance (not for macbook) */}
        {store.frameMode !== 'macbook' && (
          <div>
            <SectionHeader icon={Layers} label="Appearance" />
            <div className="space-y-3">
              <div>
                <span className="text-[11px] text-gray-500 font-medium block mb-1.5">Padding</span>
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
                  <span className="text-[11px] text-gray-500 font-medium">Corner Radius</span>
                  <span className="text-[11px] text-gray-400 font-mono">{store.borderRadius}px</span>
                </div>
                <Slider
                  value={[store.borderRadius]}
                  onValueChange={([v]) => store.setBorderRadius(v)}
                  min={0} max={40} step={1}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="reflection-switch" className="text-[11px] text-gray-500 font-medium cursor-pointer">
                  Glass Reflection
                </Label>
                <Switch
                  id="reflection-switch"
                  checked={store.reflection}
                  onCheckedChange={store.setReflection}
                />
              </div>
            </div>
          </div>
        )}

        {/* Code options */}
        {store.mode === 'code' && (
          <div>
            <SectionHeader icon={Code2} label="Code" />
            <div className="space-y-3">
              <div>
                <span className="text-[11px] text-gray-500 font-medium block mb-1.5">Language</span>
                <select
                  value={store.language}
                  onChange={(e) => store.setLanguage(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-300 transition-all capitalize"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>

              <div>
                <span className="text-[11px] text-gray-500 font-medium block mb-1.5">Theme</span>
                <div className="flex gap-1.5">
                  {CODE_THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => store.setCodeTheme(t.id)}
                      className={cn(
                        "flex-1 py-2 rounded-lg border text-[9px] font-semibold transition-all",
                        store.codeTheme === t.id
                          ? "border-blue-400 ring-1 ring-blue-400/30"
                          : "border-gray-200 hover:border-gray-300"
                      )}
                      style={{ background: t.preview, color: t.id === 'github' ? '#24292f' : '#e4e4e4' }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] text-gray-500 font-medium block mb-1.5">Window Title</span>
                <input
                  type="text"
                  value={store.titleBar}
                  onChange={(e) => store.setTitleBar(e.target.value)}
                  placeholder="filename.ts"
                  className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-300"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="linenos-switch" className="text-[11px] text-gray-500 font-medium cursor-pointer">
                    Line Numbers
                  </Label>
                  <Switch id="linenos-switch" checked={store.lineNumbers} onCheckedChange={store.setLineNumbers} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="wc-switch" className="text-[11px] text-gray-500 font-medium cursor-pointer">
                    Window Controls
                  </Label>
                  <Switch id="wc-switch" checked={store.windowControls} onCheckedChange={store.setWindowControls} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Watermark */}
        <div>
          <SectionHeader icon={Type} label="Watermark" />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="watermark-switch" className="text-[11px] text-gray-500 font-medium cursor-pointer">
                Show Watermark
              </Label>
              <Switch id="watermark-switch" checked={store.watermark} onCheckedChange={store.setWatermark} />
            </div>
            {store.watermark && (
              <input
                type="text"
                value={store.watermarkText}
                onChange={(e) => store.setWatermarkText(e.target.value)}
                placeholder="@yourhandle"
                className="w-full h-8 px-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-300"
              />
            )}
          </div>
        </div>

      </div>
    </aside>
  );
}
