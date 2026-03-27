import { useRef, useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { Canvas } from '@/components/beautifier/Canvas';
import { ExportBar } from '@/components/beautifier/ExportBar';
import { exportToImage } from '@/lib/export-utils';
import { useToast } from '@/hooks/use-toast';
import { useStore, EXPORT_PRESETS } from '@/store/use-store';

export default function Home() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const { toast } = useToast();
  const { exportPresetId, customWidth, customHeight } = useStore();

  const getExportDimensions = useCallback(() => {
    if (exportPresetId === 'auto') return null;
    if (exportPresetId === 'custom') {
      return { width: customWidth, height: customHeight };
    }
    const preset = EXPORT_PRESETS.find(p => p.id === exportPresetId);
    if (!preset || !preset.height) return null;
    return { width: preset.width, height: preset.height };
  }, [exportPresetId, customWidth, customHeight]);

  const handleExport = useCallback(async () => {
    if (!canvasRef.current) return;
    setIsExporting(true);
    try {
      const dims = getExportDimensions();
      await exportToImage(canvasRef.current, false, dims);
      toast({
        title: "Export Successful",
        description: "Your beautiful screenshot has been saved.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "There was an error generating the image.",
        variant: "destructive"
      });
    } finally {
      setIsExporting(false);
    }
  }, [getExportDimensions, toast]);

  const handleCopy = useCallback(async () => {
    if (!canvasRef.current) return;
    setIsCopying(true);
    try {
      const dims = getExportDimensions();
      await exportToImage(canvasRef.current, true, dims);
      toast({
        title: "Copied to Clipboard",
        description: "You can now paste the image anywhere.",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Make sure your browser supports clipboard writing.",
        variant: "destructive"
      });
    } finally {
      setIsCopying(false);
    }
  }, [getExportDimensions, toast]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault();
        handleExport();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleExport]);

  return (
    <div className="flex flex-col h-screen w-full bg-[#080808] overflow-hidden selection:bg-primary/30">
      <Navbar onExport={handleExport} />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar />

        <main className="flex-1 flex flex-col relative overflow-hidden">
          <div className="flex-1 overflow-auto flex items-center justify-center p-6 sm:p-10 relative"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)',
              backgroundSize: '28px 28px'
            }}
          >
            <Canvas
              ref={canvasRef}
              className="w-full max-w-[1100px]"
            />
          </div>

          <ExportBar
            onExport={handleExport}
            onCopy={handleCopy}
            isExporting={isExporting}
            isCopying={isCopying}
          />
        </main>
      </div>
    </div>
  );
}
