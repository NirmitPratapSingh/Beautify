import {
  useStore, GRADIENT_PRESETS, getCanvasAspectRatio, getGlowColor,
  ShadowLevel, BgPattern,
} from '@/store/use-store';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { CodeRenderer } from './CodeRenderer';
import { ImageDropzone } from './ImageDropzone';
import { Sparkles } from 'lucide-react';

// ─── Background CSS ────────────────────────────────────────────────────────────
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
        `radial-gradient(ellipse at 20% 20%, ${store.solidColor}99 0%, transparent 55%)`,
        `radial-gradient(ellipse at 80% 80%, ${store.solidColor}55 0%, transparent 50%)`,
        `radial-gradient(ellipse at 60% 10%, ${store.solidColor}33 0%, transparent 40%)`,
      ].join(','),
    } as React.CSSProperties;
  }
  if (store.gradientPresetId === 'custom') {
    return { background: store.customGradient } as React.CSSProperties;
  }
  const preset = GRADIENT_PRESETS.find(p => p.id === store.gradientPresetId);
  return { background: preset?.stops ?? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' } as React.CSSProperties;
}

// ─── Shadow level → CSS ───────────────────────────────────────────────────────
function buildCardShadow(level: ShadowLevel, glowEffect: boolean, glowColor: string): string {
  const inset  = '0 2px 1px rgba(255,255,255,0.13) inset';
  const border = '0 0 0 0.5px rgba(255,255,255,0.18)';

  const base: Record<ShadowLevel, string> = {
    none:     `${inset}, 0 2px 8px rgba(0,0,0,0.12), ${border}`,
    soft:     `${inset}, 0 12px 30px rgba(0,0,0,0.30), 0 4px 10px rgba(0,0,0,0.15), ${border}`,
    medium:   `${inset}, 0 28px 70px rgba(0,0,0,0.48), 0 8px 22px rgba(0,0,0,0.28), ${border}`,
    dramatic: `${inset}, 0 50px 110px rgba(0,0,0,0.72), 0 22px 44px rgba(0,0,0,0.42), ${border}`,
  };

  let shadow = base[level] ?? base.medium;
  if (glowEffect) {
    shadow += `, 0 24px 80px ${glowColor}55, 0 8px 32px ${glowColor}2a`;
  }
  return shadow;
}

// ─── Padding ──────────────────────────────────────────────────────────────────
function getPad(padding: string) {
  switch (padding) {
    case 'tight':    return '4%';
    case 'normal':   return '7%';
    case 'spacious': return '13%';
    default:         return '7%';
  }
}

// ─── Noise texture SVG ────────────────────────────────────────────────────────
const NOISE_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

// ─── Overlay layers ───────────────────────────────────────────────────────────
function NoiseLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none z-[1]" style={{
      backgroundImage: NOISE_SVG,
      backgroundRepeat: 'repeat',
      backgroundSize: '220px 220px',
      opacity: 0.09,
      mixBlendMode: 'overlay',
    }} />
  );
}

function PatternLayer({ pattern }: { pattern: BgPattern }) {
  if (pattern === 'none') return null;
  const style = pattern === 'dots'
    ? { backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.22) 1.5px, transparent 1.5px)', backgroundSize: '22px 22px' }
    : { backgroundImage: 'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '24px 24px' };
  return <div className="absolute inset-0 pointer-events-none z-[2]" style={style} />;
}

function VignetteLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none z-[3]" style={{
      background: 'radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.60) 100%)',
    }} />
  );
}

function WatermarkTag({ text }: { text: string }) {
  return (
    <div className="absolute bottom-[2.5%] right-[2.5%] text-white/45 text-[11px] font-medium flex items-center gap-1.5 z-30 pointer-events-none select-none">
      <Sparkles className="w-3 h-3" />
      {text}
    </div>
  );
}

// ─── Glass card frame ─────────────────────────────────────────────────────────
function GlassCard({
  borderRadius, reflection, cardShadow, imageScale, children,
}: {
  borderRadius: number;
  reflection: boolean;
  cardShadow: string;
  imageScale: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        borderRadius,
        boxShadow: cardShadow,
        backgroundColor: imageScale < 100 ? 'rgba(0,0,0,0.18)' : 'transparent',
      }}
    >
      {reflection && (
        <div className="absolute inset-0 z-20 pointer-events-none" style={{
          background: 'linear-gradient(148deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 38%, transparent 62%)',
          borderRadius,
        }} />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// ─── Browser window card frame ────────────────────────────────────────────────
function WindowCard({
  borderRadius, reflection, cardShadow, titleBar, children,
}: {
  borderRadius: number;
  reflection: boolean;
  cardShadow: string;
  titleBar: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-full overflow-hidden" style={{ borderRadius: borderRadius + 4, boxShadow: cardShadow }}>
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 h-10 shrink-0" style={{ background: '#1c1c1e' }}>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 mx-3">
          <div className="h-5 rounded w-52 mx-auto bg-white/[0.06] border border-white/[0.07] flex items-center justify-center">
            <span className="text-[10px] text-white/40 font-mono truncate px-2">{titleBar || 'localhost:3000'}</span>
          </div>
        </div>
      </div>
      {/* Content */}
      <div className="relative overflow-hidden" style={{ borderRadius: `0 0 ${borderRadius}px ${borderRadius}px` }}>
        {reflection && (
          <div className="absolute inset-0 z-20 pointer-events-none"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 55%)' }} />
        )}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

// ─── Main canvas ──────────────────────────────────────────────────────────────
export const Canvas = forwardRef<HTMLDivElement, { className?: string }>((props, ref) => {
  const store = useStore();
  const bgStyle  = useBackground();
  const aspectRatio = getCanvasAspectRatio(store.exportPresetId, store.orientation, store.customWidth, store.customHeight);
  const pad      = getPad(store.padding);
  const glowColor = getGlowColor(store.background, store.gradientPresetId, store.solidColor);
  const cardShadow = buildCardShadow(store.shadowLevel, store.glowEffect, glowColor);

  const content = store.mode === 'image' ? <ImageDropzone /> : <CodeRenderer />;

  return (
    <div
      ref={ref}
      className={cn('relative overflow-hidden', props.className)}
      style={{ ...bgStyle, aspectRatio }}
    >
      {/* Overlays (back to front: noise → pattern → vignette) */}
      {store.noiseTexture && <NoiseLayer />}
      <PatternLayer pattern={store.bgPattern} />
      {store.vignette && <VignetteLayer />}

      {/* Card centered within padding */}
      <div className="absolute inset-0 flex items-center justify-center z-10" style={{ padding: pad }}>
        {store.frameMode === 'window' ? (
          <WindowCard
            borderRadius={store.borderRadius}
            reflection={store.reflection}
            cardShadow={cardShadow}
            titleBar={store.mode === 'code' ? store.titleBar : 'screenshot.png'}
          >
            {content}
          </WindowCard>
        ) : (
          <GlassCard
            borderRadius={store.borderRadius}
            reflection={store.reflection}
            cardShadow={cardShadow}
            imageScale={store.imageScale}
          >
            {content}
          </GlassCard>
        )}
      </div>

      {store.watermark && store.watermarkText && (
        <WatermarkTag text={store.watermarkText} />
      )}
    </div>
  );
});

Canvas.displayName = 'Canvas';
