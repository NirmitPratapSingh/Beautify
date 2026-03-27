import { useStore } from '@/store/use-store';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { CodeRenderer } from './CodeRenderer';
import { ImageDropzone } from './ImageDropzone';
import { Sparkles } from 'lucide-react';

export const Canvas = forwardRef<HTMLDivElement, { className?: string }>((props, ref) => {
  const store = useStore();

  const getPadding = () => {
    switch (store.padding) {
      case 'tight': return '40px';
      case 'normal': return '72px';
      case 'spacious': return '110px';
      default: return '72px';
    }
  };

  const getOuterBackground = (): React.CSSProperties => {
    if (store.background === 'transparent') {
      return {
        background: 'repeating-conic-gradient(rgba(255,255,255,0.06) 0% 25%, transparent 0% 50%) 0 0 / 20px 20px'
      };
    }
    if (store.background === 'solid') {
      return { backgroundColor: store.glowColor };
    }
    if (store.background === 'mesh') {
      return {
        backgroundColor: '#080808',
        backgroundImage: [
          `radial-gradient(ellipse at 25% 30%, ${store.glowColor}55 0%, transparent 55%)`,
          `radial-gradient(ellipse at 75% 70%, ${store.glowColor}40 0%, transparent 50%)`,
          `radial-gradient(ellipse at 80% 20%, ${store.glowColor}30 0%, transparent 40%)`,
        ].join(','),
      };
    }
    // glow mode — handled with an absolutely-positioned layer
    return { backgroundColor: '#080808' };
  };

  const aspectStyle: React.CSSProperties = {};

  return (
    <div
      className={cn(
        "relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/[0.06]",
        props.className
      )}
      style={{ aspectRatio: '16/9', ...aspectStyle }}
    >
      {/* The ref'd div is what gets captured by html-to-image */}
      <div
        ref={ref}
        className="relative w-full h-full flex items-center justify-center"
        style={getOuterBackground()}
      >
        {/* Glow layer — only for 'glow' mode */}
        {store.background === 'glow' && (
          <>
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: '65%',
                height: '65%',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: store.glowColor,
                filter: `blur(${store.glowSpread}px)`,
                opacity: store.glowIntensity,
              }}
            />
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: '40%',
                height: '40%',
                top: '30%',
                left: '55%',
                transform: 'translate(-50%, -50%)',
                background: store.glowColor,
                filter: `blur(${store.glowSpread * 0.7}px)`,
                opacity: store.glowIntensity * 0.4,
              }}
            />
          </>
        )}

        {/* Padding wrapper */}
        <div
          className="relative z-10 w-full h-full flex items-center justify-center"
          style={{ padding: getPadding() }}
        >
          {/* Glassmorphic frame */}
          <div
            className="relative w-full h-full overflow-hidden"
            style={{
              borderRadius: store.borderRadius,
              background: 'rgba(255,255,255,0.07)',
              backdropFilter: store.mode === 'image' ? 'none' : 'blur(24px)',
              WebkitBackdropFilter: store.mode === 'image' ? 'none' : 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.15)',
              boxShadow: [
                '0 30px 60px -15px rgba(0,0,0,0.8)',
                '0 0 0 1px rgba(0,0,0,0.4)',
                'inset 0 1px 0 rgba(255,255,255,0.2)',
              ].join(', '),
            }}
          >
            {/* Reflection overlay */}
            {store.reflection && (
              <div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 40%, transparent 70%)',
                  borderRadius: store.borderRadius,
                }}
              />
            )}

            {/* Content */}
            <div className="relative z-10 w-full h-full">
              {store.mode === 'image' ? (
                <ImageDropzone />
              ) : (
                <CodeRenderer />
              )}
            </div>
          </div>
        </div>

        {/* Watermark */}
        {store.watermark && store.watermarkText && (
          <div className="absolute bottom-4 right-6 text-white/40 text-xs font-medium flex items-center gap-1.5 z-30 pointer-events-none">
            <Sparkles className="w-3 h-3" />
            {store.watermarkText}
          </div>
        )}
      </div>
    </div>
  );
});

Canvas.displayName = 'Canvas';
