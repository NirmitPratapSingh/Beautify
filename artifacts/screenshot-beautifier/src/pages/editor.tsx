import { useRef, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { Canvas } from '@/components/beautifier/Canvas';
import { ExportBar } from '@/components/beautifier/ExportBar';
import { exportToImage } from '@/lib/export-utils';
import { useToast } from '@/hooks/use-toast';
import { useStore, getExportDimensions } from '@/store/use-store';

export default function Editor() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const store = useStore();

  const dims = () => getExportDimensions(
    store.exportPresetId, store.orientation, store.customWidth, store.customHeight
  );

  const handleExport = useCallback(async () => {
    if (!canvasRef.current) return;
    try {
      await exportToImage(canvasRef.current, false, dims());
      toast({ title: 'Downloaded!', description: 'Your image has been saved.' });
    } catch {
      toast({ title: 'Export failed', description: 'Please try again.', variant: 'destructive' });
    }
  }, [store, toast]);

  const handleCopy = useCallback(async () => {
    if (!canvasRef.current) return;
    try {
      await exportToImage(canvasRef.current, true, dims());
      toast({ title: 'Copied!', description: 'Image copied to clipboard.' });
    } catch {
      toast({ title: 'Copy failed', description: 'Your browser may not support this.', variant: 'destructive' });
    }
  }, [store, toast]);

  // ⌘D shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') { e.preventDefault(); handleExport(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleExport]);

  // Paste from clipboard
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
    <div className="h-screen flex flex-col bg-[#f5f5f7] overflow-hidden">
      <Navbar onExport={handleExport} />

      <div className="flex flex-1 min-h-0">
        <Sidebar />

        {/* Canvas area */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Scrollable canvas zone — canvas scales to fit */}
          <div className="flex-1 overflow-auto flex items-center justify-center p-8 bg-[#eeeef0]"
            style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)', backgroundSize: '20px 20px' }}
          >
            {/* Canvas scales to fit, preserves aspect ratio */}
            <div className="w-full" style={{ maxWidth: 900, maxHeight: 'calc(100vh - 160px)' }}>
              <Canvas ref={canvasRef} className="w-full shadow-2xl shadow-black/20 rounded-[2px]" />
            </div>
          </div>

          <ExportBar onExport={handleExport} onCopy={handleCopy} />
        </main>
      </div>
    </div>
  );
}
