import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useStore, EXPORT_PRESETS } from "@/store/use-store";
import { Copy, Download } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExportBarProps {
  onExport: () => void;
  onCopy: () => void;
}

/** Returns a mini aspect ratio box size for the preview swatch */
function AspectSwatch({ w, h }: { w: number; h: number | null }) {
  if (!h) return <div className="w-4 h-3 rounded-[2px] bg-gray-300 shrink-0" />;
  const ratio = w / h;
  if (ratio > 1.6) return <div className="w-5 h-3 rounded-[2px] bg-blue-400 shrink-0" />;
  if (ratio < 0.7) return <div className="w-3 h-5 rounded-[2px] bg-violet-400 shrink-0" />;
  return <div className="w-4 h-4 rounded-[2px] bg-teal-400 shrink-0" />;
}

// Group by category
function groupPresets() {
  const groups: Record<string, typeof EXPORT_PRESETS> = {};
  for (const p of EXPORT_PRESETS) {
    if (!groups[p.category]) groups[p.category] = [];
    groups[p.category].push(p);
  }
  return groups;
}

export function ExportBar({ onExport, onCopy }: ExportBarProps) {
  const { exportPresetId, setExportPresetId, customWidth, setCustomWidth, customHeight, setCustomHeight, orientation } = useStore();
  const groups = groupPresets();
  const selectedPreset = EXPORT_PRESETS.find(p => p.id === exportPresetId);

  return (
    <div className="h-14 border-t border-gray-100 bg-white/90 backdrop-blur flex items-center gap-3 px-4 shrink-0">
      {/* Size selector */}
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <span className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider shrink-0">Export</span>
        <Select value={exportPresetId} onValueChange={setExportPresetId}>
          <SelectTrigger className="h-8 min-w-[180px] max-w-[220px] border-gray-200 text-xs bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 min-w-0">
              {selectedPreset && (
                <AspectSwatch w={selectedPreset.width} h={selectedPreset.height} />
              )}
              <SelectValue placeholder="Select size…" />
            </div>
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {Object.entries(groups).map(([cat, presets]) => (
              <SelectGroup key={cat}>
                <SelectLabel className="text-[10px] text-gray-400 uppercase tracking-widest px-2 pb-1">{cat}</SelectLabel>
                {presets.map(p => (
                  <SelectItem key={p.id} value={p.id} className="text-xs">
                    <div className="flex items-center gap-2">
                      <AspectSwatch w={p.width} h={p.height} />
                      <span>{p.label}</span>
                      {p.height && (
                        <span className="text-gray-400 font-mono text-[10px] ml-auto pl-4">
                          {p.width}×{p.height}
                        </span>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>

        {exportPresetId === 'custom' && (
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              value={customWidth}
              onChange={e => setCustomWidth(+e.target.value)}
              className="w-16 h-8 px-2 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 text-center"
              min={100}
              max={7680}
            />
            <span className="text-gray-400 text-xs">×</span>
            <input
              type="number"
              value={customHeight}
              onChange={e => setCustomHeight(+e.target.value)}
              className="w-16 h-8 px-2 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400 text-center"
              min={100}
              max={7680}
            />
          </div>
        )}

        {/* Live orientation preview badge */}
        {selectedPreset && selectedPreset.height && (
          <div className="flex items-center gap-1.5 ml-1">
            <AspectRatioPreview
              width={selectedPreset.width}
              height={selectedPreset.height}
              orientation={orientation}
            />
          </div>
        )}
      </div>

      {/* Keyboard hint */}
      <div className="hidden lg:flex items-center gap-1 text-[10px] text-gray-400">
        <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded text-[10px] font-mono">⌘D</kbd>
        <span>download</span>
      </div>

      {/* Copy button */}
      <Button
        variant="outline"
        size="sm"
        onClick={onCopy}
        className="h-8 px-3 text-xs gap-1.5 border-gray-200 text-gray-700 hover:bg-gray-50"
      >
        <Copy className="w-3.5 h-3.5" />
        Copy
      </Button>

      {/* Download button */}
      <Button
        size="sm"
        onClick={onExport}
        className="h-8 px-4 text-xs gap-1.5 bg-gray-900 hover:bg-gray-700 text-white font-semibold rounded-lg shadow-sm"
      >
        <Download className="w-3.5 h-3.5" />
        Download PNG
      </Button>
    </div>
  );
}

function AspectRatioPreview({ width, height, orientation }: { width: number; height: number; orientation: string }) {
  let w = width;
  let h = height;

  if (orientation === 'portrait') { [w, h] = [Math.min(w, h), Math.max(w, h)]; }
  else if (orientation === 'landscape') { [w, h] = [Math.max(w, h), Math.min(w, h)]; }
  else if (orientation === 'square') { h = w; }

  const ratio = w / h;
  const maxW = 36;
  const maxH = 28;
  let boxW: number, boxH: number;
  if (ratio > maxW / maxH) {
    boxW = maxW;
    boxH = Math.round(maxW / ratio);
  } else {
    boxH = maxH;
    boxW = Math.round(maxH * ratio);
  }

  return (
    <div className="flex items-center gap-1.5">
      <div
        className="rounded bg-gradient-to-br from-blue-100 to-violet-100 border border-blue-200 flex items-center justify-center"
        style={{ width: boxW, height: boxH }}
        title={`${w} × ${h}`}
      >
        <span className="text-[7px] text-blue-600 font-mono leading-none select-none">
          {ratio >= 0.99 && ratio <= 1.01 ? '1:1' : ratio > 1 ? `${(ratio).toFixed(1)}:1` : `1:${(1/ratio).toFixed(1)}`}
        </span>
      </div>
      <span className="text-[10px] text-gray-400 font-mono">{w}×{h}</span>
    </div>
  );
}
