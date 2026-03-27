import { useStore, EXPORT_PRESETS, Orientation } from '@/store/use-store';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { CodeRenderer } from './CodeRenderer';
import { ImageDropzone } from './ImageDropzone';
import { MacBookFrame } from './MacBookFrame';
import { Sparkles } from 'lucide-react';

function getAspectRatio(orientation: Orientation, exportPresetId: string, customWidth: number, customHeight: number, mode: string): string | undefined {
  // Portrait for code: let code expand freely (height = auto), no fixed ratio
  if (orientation === 'portrait' && mode === 'code') return undefined;
  if (orientation === 'auto') return undefined;
  if (orientation === 'square') return '1 / 1';
  if (orientation === 'portrait') return '9 / 16';
  // landscape — try to match export preset if set
  const preset = EXPORT_PRESETS.find(p => p.id === exportPresetId);
  if (preset && preset.height) return `${preset.width} / ${preset.height}`;
  if (exportPresetId === 'custom') return `${customWidth} / ${customHeight}`;
  return '16 / 9';
}

export const Canvas = forwardRef<HTMLDivElement, { className?: string }>((props, ref) => {
  const store = useStore();

  const getPadding = () => {
    switch (store.padding) {
      case 'tight': return '32px';
      case 'normal': return '64px';
      case 'spacious': return '100px';
      default: return '64px';
    }
  };

  const getOuterBackground = (): React.CSSProperties => {
    if (store.background === 'transparent') {
      return {
        background: 'repeating-conic-gradient(rgba(0,0,0,0.04) 0% 25%, transparent 0% 50%) 0 0 / 20px 20px',
        backgroundColor: '#f5f5f5'
      };
    }
    if (store.background === 'solid') return { backgroundColor: store.glowColor };
    if (store.background === 'mesh') {
      return {
        backgroundColor: '#07071a',
        backgroundImage: [
          `radial-gradient(ellipse at 25% 30%, ${store.glowColor}55 0%, transparent 55%)`,
          `radial-gradient(ellipse at 75% 70%, ${store.glowColor}40 0%, transparent 50%)`,
          `radial-gradient(ellipse at 80% 20%, ${store.glowColor}30 0%, transparent 40%)`,
        ].join(','),
      };
    }
    return { backgroundColor: '#07071a' };
  };

  const aspectRatio = getAspectRatio(store.orientation, store.exportPresetId, store.customWidth, store.customHeight, store.mode);

  // MacBook frame: render the full MacBook
  if (store.frameMode === 'macbook') {
    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden flex items-center justify-center", props.className)}
        style={{ ...getOuterBackground(), padding: getPadding(), aspectRatio }}
      >
        {/* Background glow */}
        {store.background === 'glow' && (
          <GlowLayers glowColor={store.glowColor} glowSpread={store.glowSpread} glowIntensity={store.glowIntensity} />
        )}
        <div className="relative z-10 w-full">
          <MacBookFrame />
        </div>
        {store.watermark && store.watermarkText && (
          <WatermarkTag text={store.watermarkText} />
        )}
      </div>
    );
  }

  // Window frame (browser-style)
  if (store.frameMode === 'window') {
    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden flex items-center justify-center", props.className)}
        style={{ ...getOuterBackground(), padding: getPadding(), aspectRatio }}
      >
        {store.background === 'glow' && (
          <GlowLayers glowColor={store.glowColor} glowSpread={store.glowSpread} glowIntensity={store.glowIntensity} />
        )}
        <div
          className="relative z-10 w-full overflow-hidden shadow-2xl"
          style={{
            borderRadius: store.borderRadius + 4,
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {/* Browser chrome */}
          <div
            className="flex items-center gap-2 px-4 h-10 shrink-0"
            style={{ background: 'rgba(30,30,30,0.9)', backdropFilter: 'blur(20px)' }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex-1 mx-3">
              <div
                className="h-5 rounded-md w-48 mx-auto flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <span className="text-[10px] text-white/40 font-mono truncate px-2">
                  {store.mode === 'code' ? store.titleBar || 'snippet.ts' : 'screenshot.png'}
                </span>
              </div>
            </div>
          </div>
          {/* Content */}
          <div
            className="relative overflow-hidden"
            style={{
              borderRadius: `0 0 ${store.borderRadius}px ${store.borderRadius}px`,
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderTop: 'none',
            }}
          >
            {store.reflection && (
              <div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)' }}
              />
            )}
            <div className="relative z-10">
              {store.mode === 'image' ? <ImageDropzone /> : <CodeRenderer />}
            </div>
          </div>
        </div>
        {store.watermark && store.watermarkText && <WatermarkTag text={store.watermarkText} />}
      </div>
    );
  }

  // Default (none frame): glassmorphic frame
  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden flex items-center justify-center", props.className)}
      style={{ ...getOuterBackground(), padding: getPadding(), aspectRatio }}
    >
      {store.background === 'glow' && (
        <GlowLayers glowColor={store.glowColor} glowSpread={store.glowSpread} glowIntensity={store.glowIntensity} />
      )}

      {/* Glassmorphic frame */}
      <div
        className="relative z-10 w-full overflow-hidden"
        style={{
          borderRadius: store.borderRadius,
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: store.mode === 'code' ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: store.mode === 'code' ? 'blur(20px)' : 'none',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 32px 64px -16px rgba(0,0,0,0.75), 0 0 0 1px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)',
        }}
      >
        {store.reflection && (
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 40%, transparent 70%)',
              borderRadius: store.borderRadius,
            }}
          />
        )}
        <div className="relative z-10">
          {store.mode === 'image' ? <ImageDropzone /> : <CodeRenderer />}
        </div>
      </div>

      {store.watermark && store.watermarkText && <WatermarkTag text={store.watermarkText} />}
    </div>
  );
});

Canvas.displayName = 'Canvas';

function GlowLayers({ glowColor, glowSpread, glowIntensity }: { glowColor: string; glowSpread: number; glowIntensity: number }) {
  return (
    <>
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '65%', height: '65%', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          background: glowColor,
          filter: `blur(${glowSpread}px)`,
          opacity: glowIntensity,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '35%', height: '35%', top: '30%', left: '58%',
          transform: 'translate(-50%, -50%)',
          background: glowColor,
          filter: `blur(${glowSpread * 0.65}px)`,
          opacity: glowIntensity * 0.35,
        }}
      />
    </>
  );
}

function WatermarkTag({ text }: { text: string }) {
  return (
    <div className="absolute bottom-4 right-5 text-white/40 text-xs font-medium flex items-center gap-1.5 z-30 pointer-events-none">
      <Sparkles className="w-3 h-3" />
      {text}
    </div>
  );
}
