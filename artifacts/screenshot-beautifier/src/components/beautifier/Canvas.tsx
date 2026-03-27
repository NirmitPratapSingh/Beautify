import { useStore, GRADIENT_PRESETS, getCanvasAspectRatio } from '@/store/use-store';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { CodeRenderer } from './CodeRenderer';
import { ImageDropzone } from './ImageDropzone';
import { MacBookFrame } from './MacBookFrame';
import { Sparkles } from 'lucide-react';

function useBackground() {
  const store = useStore();
  if (store.background === 'transparent') {
    return {
      background: 'repeating-conic-gradient(rgba(0,0,0,0.06) 0% 25%, rgba(255,255,255,0.06) 0% 50%) 0 0 / 20px 20px',
      backgroundColor: '#e0e0e0',
    };
  }
  if (store.background === 'solid') {
    return { backgroundColor: store.solidColor };
  }
  if (store.background === 'mesh') {
    const col = store.solidColor;
    return {
      backgroundColor: '#07071a',
      backgroundImage: [
        `radial-gradient(ellipse at 20% 20%, ${col}88 0%, transparent 50%)`,
        `radial-gradient(ellipse at 80% 80%, ${col}55 0%, transparent 50%)`,
        `radial-gradient(ellipse at 60% 10%, ${col}33 0%, transparent 40%)`,
      ].join(','),
    };
  }
  // gradient (default)
  if (store.gradientPresetId === 'custom') {
    return { background: store.customGradient };
  }
  const preset = GRADIENT_PRESETS.find(p => p.id === store.gradientPresetId);
  if (preset) return { background: preset.stops };
  return { background: 'linear-gradient(135deg, #374151 0%, #6b7280 100%)' };
}

function getPadding(padding: string) {
  switch (padding) {
    case 'tight':    return '5%';
    case 'normal':   return '8%';
    case 'spacious': return '13%';
    default:         return '8%';
  }
}

export const Canvas = forwardRef<HTMLDivElement, { className?: string }>((props, ref) => {
  const store = useStore();
  const bgStyle = useBackground();
  const aspectRatio = getCanvasAspectRatio(store.exportPresetId, store.orientation, store.customWidth, store.customHeight);
  const padding = getPadding(store.padding);

  const innerContent = () => {
    if (store.mode === 'image') return <ImageDropzone />;
    return <CodeRenderer />;
  };

  if (store.frameMode === 'macbook') {
    return (
      <div
        ref={ref}
        className={cn('relative overflow-hidden flex items-center justify-center', props.className)}
        style={{ ...bgStyle, aspectRatio, padding }}
      >
        <div className="relative z-10 w-full">
          <MacBookFrame />
        </div>
        {store.watermark && store.watermarkText && <WatermarkTag text={store.watermarkText} />}
      </div>
    );
  }

  if (store.frameMode === 'window') {
    return (
      <div
        ref={ref}
        className={cn('relative overflow-hidden flex items-center justify-center', props.className)}
        style={{ ...bgStyle, aspectRatio, padding }}
      >
        <div
          className="relative z-10 w-full overflow-hidden shadow-2xl"
          style={{
            borderRadius: store.borderRadius + 4,
            boxShadow: '0 24px 64px -8px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.10)',
          }}
        >
          {/* Browser titlebar */}
          <div
            className="flex items-center gap-2 px-4 h-10 shrink-0"
            style={{ background: '#1e1e1e' }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex-1 mx-3">
              <div className="h-5 rounded-md w-48 mx-auto bg-white/10 border border-white/06 flex items-center justify-center">
                <span className="text-[10px] text-white/40 font-mono truncate px-2">
                  {store.mode === 'code' ? store.titleBar || 'snippet.ts' : 'screenshot.png'}
                </span>
              </div>
            </div>
          </div>
          {/* Content area — white for image, themed for code */}
          <div
            className="relative overflow-hidden"
            style={{ borderRadius: `0 0 ${store.borderRadius}px ${store.borderRadius}px` }}
          >
            {store.reflection && (
              <div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)' }}
              />
            )}
            <div className="relative z-10">{innerContent()}</div>
          </div>
        </div>
        {store.watermark && store.watermarkText && <WatermarkTag text={store.watermarkText} />}
      </div>
    );
  }

  // Default: glass frame
  return (
    <div
      ref={ref}
      className={cn('relative overflow-hidden flex items-center justify-center', props.className)}
      style={{ ...bgStyle, aspectRatio, padding }}
    >
      {/* Content frame */}
      <div
        className="relative z-10 w-full overflow-hidden"
        style={{
          borderRadius: store.borderRadius,
          boxShadow: `
            0 32px 80px rgba(0,0,0,0.45),
            0 8px 24px rgba(0,0,0,0.3),
            0 0 0 1px rgba(255,255,255,0.12),
            inset 0 1px 0 rgba(255,255,255,0.18)
          `.trim(),
        }}
      >
        {store.reflection && (
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.04) 45%, transparent 75%)',
              borderRadius: store.borderRadius,
            }}
          />
        )}
        <div className="relative z-10">{innerContent()}</div>
      </div>

      {store.watermark && store.watermarkText && <WatermarkTag text={store.watermarkText} />}
    </div>
  );
});

Canvas.displayName = 'Canvas';

function WatermarkTag({ text }: { text: string }) {
  return (
    <div className="absolute bottom-[3%] right-[3%] text-white/40 text-xs font-medium flex items-center gap-1.5 z-30 pointer-events-none select-none">
      <Sparkles className="w-3 h-3" />
      {text}
    </div>
  );
}
