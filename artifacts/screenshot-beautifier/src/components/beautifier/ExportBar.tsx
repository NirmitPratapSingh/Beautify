import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useStore, EXPORT_PRESETS, getExportDimensions } from "@/store/use-store";
import { Copy, Download, CheckCheck, Loader2 } from "lucide-react";
import { useState } from "react";

interface ExportBarProps {
  onExport: () => Promise<void> | void;
  onCopy: () => Promise<void> | void;
}

function AspectBox({ w, h }: { w: number; h: number }) {
  const ratio = w / h;
  const maxW = 36, maxH = 28;
  let bw: number, bh: number;
  if (ratio > maxW / maxH) { bw = maxW; bh = Math.round(maxW / ratio); }
  else { bh = maxH; bw = Math.round(maxH * ratio); }
  const color = ratio > 1.05 ? 'from-blue-200 to-blue-300' : ratio < 0.95 ? 'from-violet-200 to-violet-300' : 'from-teal-200 to-teal-300';
  return (
    <div
      className={`rounded bg-gradient-to-br ${color} border border-black/10 flex-shrink-0`}
      style={{ width: bw, height: bh }}
    />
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

  const [downloading, setDownloading] = useState(false);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try { await onExport(); } finally { setDownloading(false); }
  };

  const handleCopy = async () => {
    if (copying) return;
    setCopying(true);
    try {
      await onCopy();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } finally { setCopying(false); }
  };

  // Estimated output size
  const outputLabel = dims
    ? `${dims.width} × ${dims.height} px`
    : '3× super-res';

  return (
    <div className="h-14 border-t border-gray-100 bg-white/95 backdrop-blur-sm flex items-center gap-3 px-4 shrink-0">
      {/* Left: size selector + output info */}
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest shrink-0">Export</span>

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
                      <div className="flex items-center gap-2.5 min-w-0">
                        {d
                          ? <AspectBox w={d.width} h={d.height} />
                          : <div className="w-9 h-7 rounded bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0">
                              <span className="text-[7px] text-gray-400">Auto</span>
                            </div>
                        }
                        <span>{p.label}</span>
                        {d && <span className="text-gray-400 font-mono text-[10px] ml-auto pl-3">{d.width}×{d.height}</span>}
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

        {/* Output size pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-200">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
          <span className="text-[10px] text-gray-500 font-mono whitespace-nowrap">{outputLabel}</span>
        </div>
      </div>

      {/* Right: keyboard hint + buttons */}
      <div className="flex items-center gap-2">
        <div className="hidden xl:flex items-center gap-1 text-[10px] text-gray-400">
          <kbd className="px-1.5 py-0.5 bg-gray-100 border border-gray-200 rounded text-[9px] font-mono">⌘D</kbd>
          <span>download</span>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          disabled={copying}
          className="h-8 px-3 text-xs gap-1.5 border-gray-200 text-gray-700 hover:bg-gray-50 min-w-[72px]"
        >
          {copying ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : copied ? (
            <><CheckCheck className="w-3.5 h-3.5 text-green-500" /> Copied!</>
          ) : (
            <><Copy className="w-3.5 h-3.5" /> Copy</>
          )}
        </Button>

        <Button
          size="sm"
          onClick={handleDownload}
          disabled={downloading}
          className="h-8 px-4 text-xs gap-1.5 bg-gray-900 hover:bg-gray-700 text-white font-semibold rounded-lg min-w-[130px]"
        >
          {downloading ? (
            <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Exporting…</>
          ) : (
            <><Download className="w-3.5 h-3.5" /> Download PNG</>
          )}
        </Button>
      </div>
    </div>
  );
}
