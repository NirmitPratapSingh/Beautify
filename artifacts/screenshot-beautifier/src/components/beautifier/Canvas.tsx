import { useStore, GRADIENT_PRESETS, getCanvasAspectRatio } from '@/store/use-store';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { CodeRenderer } from './CodeRenderer';
import { ImageDropzone } from './ImageDropzone';
import { Sparkles } from 'lucide-react';

function useBackground() {
  const store = useStore();
  if (store.background === 'transparent') {
    return {
      background: 'repeating-conic-gradient(rgba(255,255,255,0.06) 0% 25%, rgba(255,255,255,0.02) 0% 50%) 0 0 / 20px 20px',
      backgroundColor: '#18181b',
    } as React.CSSProperties;
  }
  if (store.background === 'solid') {
    return { backgroundColor: store.solidColor } as React.CSSProperties;
  }
  if (store.background === 'mesh') {
    return {
      backgroundColor: '#09090b',
      backgroundImage: [
        `radial-gradient(ellipse at 20% 20%, ${store.solidColor}88 0%, transparent 55%)`,
        `radial-gradient(ellipse at 80% 80%, ${store.solidColor}44 0%, transparent 50%)`,
        `radial-gradient(ellipse at 60% 10%, ${store.solidColor}22 0%, transparent 40%)`,
      ].join(','),
    } as React.CSSProperties;
  }
  // gradient
  if (store.gradientPresetId === 'custom') {
    return { background: store.customGradient } as React.CSSProperties;
  }
  const preset = GRADIENT_PRESETS.find(p => p.id === store.gradientPresetId);
  return { background: preset?.stops ?? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' } as React.CSSProperties;
}

function getPaddingPct(padding: string) {
  switch (padding) {
    case 'tight':    return '4%';
    case 'normal':   return '7%';
    case 'spacious': return '12%';
    default:         return '7%';
  }
}

export const Canvas = forwardRef<HTMLDivElement, { className?: string }>((props, ref) => {
  const store = useStore();
  const bgStyle = useBackground();
  const aspectRatio = getCanvasAspectRatio(store.exportPresetId, store.orientation, store.customWidth, store.customHeight);
  const pad = getPaddingPct(store.padding);

  const contentBlock = store.mode === 'image' ? <ImageDropzone /> : <CodeRenderer />;

  // Window/browser frame
  if (store.frameMode === 'window') {
    return (
      <div
        ref={ref}
        className={cn('relative overflow-hidden flex items-center justify-center', props.className)}
        style={{ ...bgStyle, aspectRatio, padding: pad }}
      >
        <div
          className="relative z-10 w-full overflow-hidden"
          style={{
            borderRadius: store.borderRadius + 4,
            boxShadow: '0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.10)',
          }}
        >
          {/* Titlebar */}
          <div className="flex items-center gap-2 px-4 h-10 shrink-0" style={{ background: '#1c1c1e' }}>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57] shadow-sm" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e] shadow-sm" />
              <div className="w-3 h-3 rounded-full bg-[#28c840] shadow-sm" />
            </div>
            <div className="flex-1 mx-3">
              <div className="h-5 rounded w-52 mx-auto bg-white/[0.06] border border-white/[0.07] flex items-center justify-center">
                <span className="text-[10px] text-white/35 font-mono truncate px-2">
                  {store.mode === 'code' ? store.titleBar || 'snippet.ts' : 'screenshot.png'}
                </span>
              </div>
            </div>
          </div>
          {/* Content */}
          <div className="relative overflow-hidden" style={{ borderRadius: `0 0 ${store.borderRadius}px ${store.borderRadius}px` }}>
            {store.reflection && (
              <div className="absolute inset-0 z-20 pointer-events-none"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 55%)' }} />
            )}
            <div className="relative z-10">{contentBlock}</div>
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
      style={{ ...bgStyle, aspectRatio, padding: pad }}
    >
      {/* Glass content frame */}
      <div
        className="relative z-10 w-full overflow-hidden"
        style={{
          borderRadius: store.borderRadius,
          boxShadow: [
            '0 2px 1px rgba(255,255,255,0.12) inset',
            '0 32px 80px rgba(0,0,0,0.50)',
            '0 8px 24px rgba(0,0,0,0.30)',
            '0 0 0 0.5px rgba(255,255,255,0.18)',
          ].join(', '),
        }}
      >
        {store.reflection && (
          <div className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background: 'linear-gradient(148deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 40%, transparent 65%)',
              borderRadius: store.borderRadius,
            }}
          />
        )}
        <div className="relative z-10">{contentBlock}</div>
      </div>

      {store.watermark && store.watermarkText && <WatermarkTag text={store.watermarkText} />}
    </div>
  );
});

Canvas.displayName = 'Canvas';

function WatermarkTag({ text }: { text: string }) {
  return (
    <div className="absolute bottom-[3%] right-[3%] text-white/40 text-[11px] font-medium flex items-center gap-1.5 z-30 pointer-events-none select-none">
      <Sparkles className="w-3 h-3" />
      {text}
    </div>
  );
}
