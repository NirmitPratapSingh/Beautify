import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useStore, EXPORT_PRESETS, getExportDimensions, getCanvasAspectRatio } from "@/store/use-store";
import { Copy, Download } from "lucide-react";

interface ExportBarProps {
  onExport: () => void;
  onCopy: () => void;
}

function AspectBox({ w, h, label }: { w: number; h: number; label?: string }) {
  const ratio = w / h;
  const maxW = 40, maxH = 32;
  let bw: number, bh: number;
  if (ratio > maxW / maxH) { bw = maxW; bh = Math.round(maxW / ratio); }
  else { bh = maxH; bw = Math.round(maxH * ratio); }

  const isLandscape = ratio > 1.05;
  const isPortrait = ratio < 0.95;
  const color = isLandscape ? 'from-blue-200 to-blue-300' : isPortrait ? 'from-violet-200 to-violet-300' : 'from-teal-200 to-teal-300';

  return (
    <div className="flex items-center gap-2">
      <div className={`rounded bg-gradient-to-br ${color} border border-black/10 flex items-center justify-center flex-shrink-0`} style={{ width: bw, height: bh }}>
        <span className="text-[7px] font-mono text-gray-600 leading-none select-none">
          {ratio >= 0.99 && ratio <= 1.01 ? '1:1' : ratio > 1 ? `${ratio.toFixed(1)}:1` : `1:${(1/ratio).toFixed(1)}`}
        </span>
      </div>
      {label && <span className="text-[10px] text-gray-400 font-mono">{w}×{h}</span>}
    </div>
  );
}

function groupPresets() {
  const groups: Record<string, typeof EXPORT_PRESETS> = {};
  for (const p of EXPORT_PRESETS) {
    if (!groups[p.category]) groups[p.category] = [];
    groups[p.category].push(p);
  }
  return groups;
}

export function ExportBar({ onExport, onCopy }: ExportBarProps) {
  const store = useStore();
  const groups = groupPresets();
  const dims = getExportDimensions(store.exportPresetId, store.orientation, store.customWidth, store.customHeight);

  return (
    <div className="h-14 border-t border-gray-100 bg-white/95 backdrop-blur flex items-center gap-3 px-4 shrink-0">
      {/* Size selector */}
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider shrink-0">Export</span>
        <Select value={store.exportPresetId} onValueChange={store.setExportPresetId}>
          <SelectTrigger className="h-8 min-w-[180px] max-w-[220px] border-gray-200 text-xs bg-gray-50 rounded-lg">
            <SelectValue placeholder="Select size…" />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {Object.entries(groups).map(([cat, presets]) => (
              <SelectGroup key={cat}>
                <SelectLabel className="text-[10px] text-gray-400 uppercase tracking-widest px-2 pb-1">{cat}</SelectLabel>
                {presets.map(p => {
                  const d = p.height ? getExportDimensions(p.id, store.orientation, store.customWidth, store.customHeight) : null;
                  return (
                    <SelectItem key={p.id} value={p.id} className="text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        {d ? <AspectBox w={d.width} h={d.height} /> : <div className="w-10 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center"><span className="text-[7px] text-gray-400">Auto</span></div>}
                        <span>{p.label}</span>
                        {d && <span className="text-gray-400 font-mono text-[10px] ml-auto pl-4">{d.width}×{d.height}</span>}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>

        {store.exportPresetId === 'custom' && (
          <div className="flex items-center gap-1.5">
            <input type="number" value={store.customWidth} onChange={e => store.setCustomWidth(+e.target.value)}
              className="w-16 h-8 px-2 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 text-center"
              min={100} max={7680}
            />
            <span className="text-gray-400 text-xs">×</span>
            <input type="number" value={store.customHeight} onChange={e => store.setCustomHeight(+e.target.value)}
              className="w-16 h-8 px-2 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 text-center"
              min={100} max={7680}
            />
          </div>
        )}

        {/* Live aspect ratio preview */}
        {dims && (
          <div className="flex items-center ml-1">
            <AspectBox w={dims.width} h={dims.height} label={`${dims.width}×${dims.height}`} />
          </div>
        )}
      </div>

      {/* Keyboard shortcut */}
      <div className="hidden lg:flex items-center gap-1 text-[10px] text-gray-400">
        <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded text-[10px] font-mono">⌘D</kbd>
        <span>download</span>
      </div>

      <Button variant="outline" size="sm" onClick={onCopy}
        className="h-8 px-3 text-xs gap-1.5 border-gray-200 text-gray-700 hover:bg-gray-50">
        <Copy className="w-3.5 h-3.5" /> Copy
      </Button>

      <Button size="sm" onClick={onExport}
        className="h-8 px-4 text-xs gap-1.5 bg-gray-900 hover:bg-gray-700 text-white font-semibold rounded-lg">
        <Download className="w-3.5 h-3.5" /> Download PNG
      </Button>
    </div>
  );
}
