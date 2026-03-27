import { useRef, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { Canvas } from '@/components/beautifier/Canvas';
import { ExportBar } from '@/components/beautifier/ExportBar';
import { exportToImage } from '@/lib/export-utils';
import { useToast } from '@/hooks/use-toast';
import { useStore, EXPORT_PRESETS } from '@/store/use-store';

export default function Editor() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const store = useStore();

  const getExportDimensions = () => {
    const preset = EXPORT_PRESETS.find(p => p.id === store.exportPresetId);
    if (!preset || preset.id === 'auto') return undefined;
    if (preset.id === 'custom') return { width: store.customWidth, height: store.customHeight };
    if (!preset.height) return undefined;
    let w = preset.width;
    let h = preset.height;
    if (store.orientation === 'portrait') { [w, h] = [Math.min(w, h), Math.max(w, h)]; }
    else if (store.orientation === 'landscape') { [w, h] = [Math.max(w, h), Math.min(w, h)]; }
    else if (store.orientation === 'square') { h = w; }
    return { width: w, height: h };
  };

  const handleExport = useCallback(async () => {
    if (!canvasRef.current) return;
    const dims = getExportDimensions();
    try {
      await exportToImage(canvasRef.current, false, dims ?? null);
      toast({ title: 'Downloaded!', description: 'Your image has been saved.' });
    } catch {
      toast({ title: 'Export failed', description: 'Please try again.', variant: 'destructive' });
    }
  }, [store, toast]);

  const handleCopy = useCallback(async () => {
    if (!canvasRef.current) return;
    const dims = getExportDimensions();
    try {
      await exportToImage(canvasRef.current, true, dims ?? null);
      toast({ title: 'Copied!', description: 'Image copied to clipboard.' });
    } catch {
      toast({ title: 'Copy failed', description: 'Your browser may not support this.', variant: 'destructive' });
    }
  }, [store, toast]);

  // Keyboard shortcut ⌘D
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault();
        handleExport();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleExport]);

  // Paste image from clipboard
  useEffect(() => {
    const handler = async (e: ClipboardEvent) => {
      if (store.mode !== 'image') return;
      const items = Array.from(e.clipboardData?.items ?? []);
      const imgItem = items.find(i => i.type.startsWith('image/'));
      if (!imgItem) return;
      const file = imgItem.getAsFile();
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => store.setImage(reader.result as string);
      reader.readAsDataURL(file);
    };
    window.addEventListener('paste', handler);
    return () => window.removeEventListener('paste', handler);
  }, [store]);

  return (
    <div className="h-screen flex flex-col bg-[#f7f7f7] overflow-hidden">
      <Navbar onExport={handleExport} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main canvas area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Canvas scroll area */}
          <div className="flex-1 overflow-auto flex items-center justify-center p-8 bg-[#f0f0f2]">
            <div
              className="w-full max-w-4xl"
              style={{
                maxHeight: store.orientation === 'portrait' ? '80vh' : undefined,
              }}
            >
              <Canvas
                ref={canvasRef}
                className="w-full min-h-[300px]"
              />
            </div>
          </div>

          {/* Export bar */}
          <ExportBar onExport={handleExport} onCopy={handleCopy} />
        </main>
      </div>
    </div>
  );
}
