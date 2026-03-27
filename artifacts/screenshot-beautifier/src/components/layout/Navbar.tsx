import { MonitorPlay, Code2, Trash2, Download, Keyboard, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useStore } from '@/store/use-store';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

export function Navbar({ onExport }: { onExport: () => void }) {
  const { mode, setMode, setImage, setCode } = useStore();

  // Paste from clipboard (images)
  useEffect(() => {
    const handlePaste = async (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (!file) continue;
          const reader = new FileReader();
          reader.onload = () => setImage(reader.result as string);
          reader.readAsDataURL(file);
          setMode('image');
          break;
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [setImage, setMode]);

  return (
    <nav className="h-14 border-b border-white/[0.06] bg-[#0a0a0a]/90 backdrop-blur-xl flex items-center justify-between px-5 z-50 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-500/25">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="hidden sm:block">
          <span className="font-semibold text-white text-sm tracking-tight">Beautify</span>
          <span className="ml-1.5 text-xs text-zinc-500 font-medium">Screenshot Beautifier</span>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex items-center bg-white/[0.04] p-1 rounded-xl border border-white/[0.06]">
        {[
          { value: 'image', label: 'Image', icon: MonitorPlay },
          { value: 'code', label: 'Code', icon: Code2 },
        ].map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setMode(value as 'image' | 'code')}
            className={`relative px-4 py-1.5 text-sm font-medium rounded-lg transition-colors z-10 ${
              mode === value ? 'text-white' : 'text-zinc-500 hover:text-zinc-200'
            }`}
          >
            {mode === value && (
              <motion.div
                layoutId="mode-pill"
                className="absolute inset-0 bg-white/10 rounded-lg -z-10"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="flex items-center gap-1.5">
              <Icon className="w-3.5 h-3.5" />
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-zinc-500 hover:text-white hover:bg-white/[0.06]"
              onClick={() => {
                if (mode === 'image') setImage(null);
                else setCode('');
              }}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Clear content</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-zinc-500 hover:text-white hover:bg-white/[0.06]"
            >
              <Keyboard className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="text-xs">
            <div className="space-y-1">
              <div className="flex gap-3 justify-between">
                <span className="text-zinc-400">Download</span>
                <kbd className="font-mono">⌘D</kbd>
              </div>
              <div className="flex gap-3 justify-between">
                <span className="text-zinc-400">Paste image</span>
                <kbd className="font-mono">⌘V</kbd>
              </div>
            </div>
          </TooltipContent>
        </Tooltip>

        <div className="w-px h-5 bg-white/[0.08] mx-1" />

        <Button
          onClick={onExport}
          className="h-8 px-4 bg-white text-black hover:bg-zinc-100 font-semibold text-sm shadow-sm"
        >
          <Download className="w-3.5 h-3.5 mr-1.5" />
          Export
        </Button>
      </div>
    </nav>
  );
}
