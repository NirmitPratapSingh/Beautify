import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore, Padding, BackgroundType, BackgroundPreset, CodeTheme, PRESET_COLORS } from '@/store/use-store';
import { ChevronDown, Paintbrush, Square, Code2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const PRESET_SWATCH: Record<BackgroundPreset, string> = {
  amber: '#f59e0b',
  purple: '#a855f7',
  blue: '#3b82f6',
  rose: '#f43f5e',
  emerald: '#10b981',
  custom: 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)',
};

function Section({
  title,
  icon: Icon,
  defaultOpen = true,
  children,
}: {
  title: string;
  icon: React.ElementType;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-white/[0.05] last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-3.5 text-zinc-300 hover:text-white hover:bg-white/[0.03] transition-colors"
      >
        <div className="flex items-center gap-2.5 font-medium text-sm">
          <Icon className="w-4 h-4 opacity-60" />
          {title}
        </div>
        <ChevronDown className={cn('w-4 h-4 opacity-40 transition-transform duration-200', open && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ControlRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">{label}</Label>
      {children}
    </div>
  );
}

function SegmentControl({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex bg-white/[0.04] p-0.5 rounded-lg border border-white/[0.06]">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'flex-1 py-1.5 text-xs font-medium rounded-md capitalize transition-all',
            value === opt.value
              ? 'bg-white/10 text-white shadow-sm'
              : 'text-zinc-500 hover:text-zinc-300'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function SliderRow({ label, value, min, max, format: fmt, onChange }: {
  label: string;
  value: number;
  min: number;
  max: number;
  format?: (v: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex justify-between items-center">
        <Label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">{label}</Label>
        <span className="text-xs text-zinc-400 font-mono tabular-nums">{fmt ? fmt(value) : value}</span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={1}
        onValueChange={([v]) => onChange(v)}
        className="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4 [&_[role=slider]]:border-2"
      />
    </div>
  );
}

function ToggleRow({ label, id, checked, onChange }: {
  label: string;
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <Label className="text-sm text-zinc-400 cursor-pointer" htmlFor={id}>{label}</Label>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

export function Sidebar() {
  const store = useStore();

  return (
    <aside className="w-72 xl:w-80 border-r border-white/[0.05] bg-[#0d0d0d] flex-shrink-0 overflow-y-auto"
      style={{ height: 'calc(100vh - 4rem)' }}
    >
      {/* Background Section */}
      <Section title="Background" icon={Paintbrush} defaultOpen>
        <ControlRow label="Type">
          <SegmentControl
            options={[
              { value: 'glow', label: 'Glow' },
              { value: 'mesh', label: 'Mesh' },
              { value: 'solid', label: 'Solid' },
              { value: 'transparent', label: 'None' },
            ]}
            value={store.background}
            onChange={(v) => store.setBackground(v as BackgroundType)}
          />
        </ControlRow>

        {store.background !== 'transparent' && (
          <ControlRow label="Color">
            <div className="flex flex-wrap gap-2.5">
              {(Object.keys(PRESET_SWATCH) as BackgroundPreset[]).map((preset) => (
                <button
                  key={preset}
                  onClick={() => store.setBackgroundPreset(preset)}
                  title={preset}
                  className={cn(
                    'w-9 h-9 rounded-full border-2 transition-all duration-200',
                    store.backgroundPreset === preset
                      ? 'border-white scale-110 shadow-lg shadow-black/30'
                      : 'border-transparent hover:scale-105 hover:border-white/30'
                  )}
                  style={
                    preset === 'custom'
                      ? { background: PRESET_SWATCH.custom }
                      : { backgroundColor: PRESET_SWATCH[preset] }
                  }
                />
              ))}
            </div>
            {store.backgroundPreset === 'custom' && (
              <div className="flex gap-2 items-center mt-1">
                <input
                  type="color"
                  value={store.glowColor}
                  onChange={(e) => store.setGlowColor(e.target.value)}
                  className="w-9 h-9 rounded cursor-pointer border-0 bg-transparent p-0.5 shrink-0"
                />
                <Input
                  value={store.glowColor}
                  onChange={(e) => store.setGlowColor(e.target.value)}
                  className="h-9 text-xs bg-white/5 border-white/10 font-mono"
                />
              </div>
            )}
          </ControlRow>
        )}

        {store.background === 'glow' && (
          <>
            <SliderRow
              label="Intensity"
              value={Math.round(store.glowIntensity * 100)}
              min={0}
              max={100}
              format={(v) => `${v}%`}
              onChange={(v) => store.setGlowIntensity(v / 100)}
            />
            <SliderRow
              label="Spread"
              value={store.glowSpread}
              min={20}
              max={250}
              format={(v) => `${v}px`}
              onChange={store.setGlowSpread}
            />
          </>
        )}
      </Section>

      {/* Frame Section */}
      <Section title="Frame" icon={Square} defaultOpen>
        <ControlRow label="Padding">
          <SegmentControl
            options={[
              { value: 'tight', label: 'Tight' },
              { value: 'normal', label: 'Normal' },
              { value: 'spacious', label: 'Spacious' },
            ]}
            value={store.padding}
            onChange={(v) => store.setPadding(v as Padding)}
          />
        </ControlRow>

        <SliderRow
          label="Corner Radius"
          value={store.borderRadius}
          min={0}
          max={48}
          format={(v) => `${v}px`}
          onChange={store.setBorderRadius}
        />

        <ToggleRow
          label="Glass Reflection"
          id="reflection-toggle"
          checked={store.reflection}
          onChange={store.setReflection}
        />
      </Section>

      {/* Code Settings — only shown in code mode */}
      {store.mode === 'code' && (
        <Section title="Code" icon={Code2} defaultOpen>
          <ControlRow label="Theme">
            <Select value={store.codeTheme} onValueChange={(v) => store.setCodeTheme(v as CodeTheme)}>
              <SelectTrigger className="w-full bg-white/[0.04] border-white/[0.08] h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dark">VS Code Dark</SelectItem>
                <SelectItem value="dracula">Dracula</SelectItem>
                <SelectItem value="nord">Nord</SelectItem>
                <SelectItem value="github">GitHub Light</SelectItem>
              </SelectContent>
            </Select>
          </ControlRow>

          <ControlRow label="Language">
            <Select value={store.language} onValueChange={store.setLanguage}>
              <SelectTrigger className="w-full bg-white/[0.04] border-white/[0.08] h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="javascript">JavaScript</SelectItem>
                <SelectItem value="typescript">TypeScript</SelectItem>
                <SelectItem value="jsx">JSX</SelectItem>
                <SelectItem value="tsx">TSX</SelectItem>
                <SelectItem value="python">Python</SelectItem>
                <SelectItem value="rust">Rust</SelectItem>
                <SelectItem value="go">Go</SelectItem>
                <SelectItem value="html">HTML</SelectItem>
                <SelectItem value="css">CSS</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="bash">Bash / Shell</SelectItem>
                <SelectItem value="sql">SQL</SelectItem>
                <SelectItem value="yaml">YAML</SelectItem>
              </SelectContent>
            </Select>
          </ControlRow>

          <ControlRow label="Title">
            <Input
              value={store.titleBar}
              onChange={(e) => store.setTitleBar(e.target.value)}
              className="h-9 bg-white/[0.04] border-white/[0.08] text-sm placeholder:text-zinc-600"
              placeholder="e.g. index.tsx"
            />
          </ControlRow>

          <div className="space-y-3">
            <ToggleRow label="Line Numbers" id="line-numbers" checked={store.lineNumbers} onChange={store.setLineNumbers} />
            <ToggleRow label="Window Controls" id="window-controls" checked={store.windowControls} onChange={store.setWindowControls} />
          </div>
        </Section>
      )}

      {/* Watermark Section */}
      <Section title="Watermark" icon={Sparkles} defaultOpen={false}>
        <ToggleRow label="Show Watermark" id="watermark-toggle" checked={store.watermark} onChange={store.setWatermark} />
        <AnimatePresence>
          {store.watermark && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <Input
                value={store.watermarkText}
                onChange={(e) => store.setWatermarkText(e.target.value)}
                className="h-9 bg-white/[0.04] border-white/[0.08] text-sm"
                placeholder="@yourhandle"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </Section>
    </aside>
  );
}
