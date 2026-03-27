import { Image, Code2, Trash2, Zap, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/use-store';
import { cn } from '@/lib/utils';
import { useLocation } from 'wouter';

export function Navbar({ onExport }: { onExport: () => void }) {
  const { mode, setMode, setImage } = useStore();
  const [, navigate] = useLocation();

  return (
    <header className="h-12 border-b border-gray-100 bg-white/90 backdrop-blur-lg flex items-center px-4 gap-3 shrink-0 sticky top-0 z-40">
      {/* Logo / back */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 mr-2 group"
        title="Back to home"
      >
        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-sm">
          <Zap className="w-3 h-3 text-white" />
        </div>
        <span className="font-semibold text-gray-900 text-sm hidden sm:block tracking-tight">Beautify</span>
        <ArrowLeft className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity -ml-1" />
      </button>

      {/* Mode toggle */}
      <div className="flex gap-0.5 bg-gray-100 rounded-lg p-1">
        {([
          { id: 'image', label: 'Image', icon: Image },
          { id: 'code', label: 'Code', icon: Code2 },
        ] as const).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setMode(id)}
            className={cn(
              "flex items-center gap-1.5 h-7 px-3 rounded-md text-xs font-medium transition-all",
              mode === id
                ? "bg-white text-gray-900 shadow-sm border border-black/[0.06]"
                : "text-gray-500 hover:text-gray-700"
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1" />

      {/* Clear */}
      {mode === 'image' && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setImage(null)}
          className="h-8 px-3 text-xs text-gray-400 hover:text-red-500 hover:bg-red-50 gap-1.5"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </Button>
      )}
    </header>
  );
}
