import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStore, EXPORT_PRESETS } from "@/store/use-store";
import { Copy, Download, Ruler } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExportBarProps {
  onExport: () => void;
  onCopy: () => void;
  isExporting: boolean;
  isCopying: boolean;
}

const CATEGORIES = ['General', 'Twitter / X', 'LinkedIn', 'Instagram', 'YouTube', 'Reddit', 'Presentation', 'Custom'];

export function ExportBar({ onExport, onCopy, isExporting, isCopying }: ExportBarProps) {
  const store = useStore();

  const activePreset = EXPORT_PRESETS.find(p => p.id === store.exportPresetId) ?? EXPORT_PRESETS[0];

  return (
    <div className="h-16 border-t border-white/5 bg-black/50 backdrop-blur-xl flex items-center justify-between px-6 z-40 shrink-0 gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <Ruler className="w-4 h-4 text-zinc-500" />
          <Label className="text-sm font-medium text-zinc-400 whitespace-nowrap">Export Size</Label>
        </div>

        <Select value={store.exportPresetId} onValueChange={(v) => store.setExportPresetId(v)}>
          <SelectTrigger className="w-[200px] bg-white/5 border-white/10 h-9 text-sm text-white shrink-0">
            <SelectValue placeholder="Select preset" />
          </SelectTrigger>
          <SelectContent className="max-h-[400px]">
            {CATEGORIES.map((cat) => {
              const presets = EXPORT_PRESETS.filter(p => p.category === cat);
              if (!presets.length) return null;
              return (
                <SelectGroup key={cat}>
                  <SelectLabel className="text-xs text-zinc-500 font-semibold uppercase tracking-wider px-2 py-1">{cat}</SelectLabel>
                  {presets.map(p => (
                    <SelectItem key={p.id} value={p.id}>
                      <span className="flex items-center gap-2">
                        {p.label}
                        {p.height && (
                          <span className="text-xs text-zinc-500 font-mono">{p.width}×{p.height}</span>
                        )}
                      </span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              );
            })}
          </SelectContent>
        </Select>

        {store.exportPresetId === 'custom' && (
          <div className="flex items-center gap-2 shrink-0">
            <Input
              type="number"
              value={store.customWidth}
              onChange={(e) => store.setCustomWidth(Number(e.target.value))}
              className="w-20 h-9 bg-white/5 border-white/10 text-center text-sm"
              placeholder="W"
            />
            <span className="text-zinc-500 text-sm">×</span>
            <Input
              type="number"
              value={store.customHeight}
              onChange={(e) => store.setCustomHeight(Number(e.target.value))}
              className="w-20 h-9 bg-white/5 border-white/10 text-center text-sm"
              placeholder="H"
            />
            <span className="text-xs text-zinc-500">px</span>
          </div>
        )}

        {activePreset && activePreset.id !== 'auto' && activePreset.id !== 'custom' && (
          <div className="hidden sm:flex items-center gap-1.5 bg-white/5 rounded-md px-3 py-1.5 border border-white/5">
            <span className="text-xs font-mono text-zinc-300">
              {activePreset.width} × {activePreset.height}
            </span>
            <span className="text-xs text-zinc-500">px</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden md:block text-xs text-zinc-600 mr-1">⌘D to download</span>
        <Button
          variant="outline"
          onClick={onCopy}
          disabled={isCopying}
          className={cn(
            "border-white/10 bg-white/5 hover:bg-white/10 text-white h-9 px-4",
            isCopying && "opacity-70"
          )}
        >
          <Copy className="w-4 h-4 mr-2" />
          {isCopying ? 'Copying...' : 'Copy'}
        </Button>
        <Button
          onClick={onExport}
          disabled={isExporting}
          className={cn(
            "bg-primary hover:bg-primary/90 text-primary-foreground h-9 px-5 shadow-lg shadow-primary/25 font-semibold",
            isExporting && "opacity-70"
          )}
        >
          <Download className="w-4 h-4 mr-2" />
          {isExporting ? 'Exporting...' : 'Download PNG'}
        </Button>
      </div>
    </div>
  );
}
