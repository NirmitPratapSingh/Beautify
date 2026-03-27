import { useStore } from '@/store/use-store';
import { CodeRenderer } from './CodeRenderer';
import { ImageDropzone } from './ImageDropzone';
import { Sparkles } from 'lucide-react';

// MacBook-style SVG bezel frame with wallpaper
export function MacBookFrame() {
  const store = useStore();

  return (
    <div className="w-full flex flex-col items-center">
      {/* MacBook body */}
      <div className="relative w-full" style={{ maxWidth: 800 }}>
        {/* Screen bezel */}
        <div
          className="relative w-full rounded-t-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%)',
            paddingTop: '3.5%',
            paddingLeft: '3.5%',
            paddingRight: '3.5%',
            paddingBottom: '2%',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px rgba(0,0,0,0.6)',
          }}
        >
          {/* Camera dot */}
          <div className="absolute top-[1.2%] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#3a3a3a] border border-[#444]" />

          {/* Screen area */}
          <div
            className="relative w-full overflow-hidden rounded-sm"
            style={{ aspectRatio: '16/10' }}
          >
            {/* Wallpaper background */}
            <WallpaperLayer glowColor={store.glowColor} background={store.background} />

            {/* Content inside macbook screen */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div
                className="relative overflow-hidden w-full"
                style={{
                  maxHeight: '100%',
                  borderRadius: store.borderRadius,
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)',
                }}
              >
                {store.reflection && (
                  <div
                    className="absolute inset-0 z-20 pointer-events-none"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 50%, transparent 80%)',
                      borderRadius: store.borderRadius,
                    }}
                  />
                )}
                <div className="relative z-10">
                  {store.mode === 'image' ? <ImageDropzone /> : <CodeRenderer />}
                </div>
              </div>
            </div>

            {/* Watermark */}
            {store.watermark && store.watermarkText && (
              <div className="absolute bottom-3 right-4 text-white/40 text-[10px] font-medium flex items-center gap-1 z-30">
                <Sparkles className="w-2.5 h-2.5" />
                {store.watermarkText}
              </div>
            )}
          </div>
        </div>

        {/* Hinge */}
        <div
          className="w-full h-2.5 relative"
          style={{ background: 'linear-gradient(180deg, #1a1a1a 0%, #3a3a3a 50%, #2a2a2a 100%)' }}
        >
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-24 h-full bg-[#333] rounded-b-sm" />
        </div>

        {/* Base / keyboard */}
        <div
          className="w-[108%] -ml-[4%] h-4 rounded-b-xl"
          style={{
            background: 'linear-gradient(180deg, #c8c8c8 0%, #b0b0b0 100%)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
          }}
        >
          {/* Trackpad hint */}
          <div className="mx-auto w-20 h-2.5 mt-0.5 rounded-b-lg bg-[#bbb]/60" />
        </div>
      </div>
    </div>
  );
}

function WallpaperLayer({ glowColor, background }: { glowColor: string; background: string }) {
  if (background === 'solid') {
    return <div className="absolute inset-0" style={{ backgroundColor: glowColor }} />;
  }

  if (background === 'mesh') {
    return (
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#080818',
          backgroundImage: [
            `radial-gradient(ellipse at 30% 40%, ${glowColor}55 0%, transparent 60%)`,
            `radial-gradient(ellipse at 70% 60%, ${glowColor}30 0%, transparent 50%)`,
            `radial-gradient(ellipse at 10% 80%, ${glowColor}20 0%, transparent 40%)`,
          ].join(','),
        }}
      />
    );
  }

  if (background === 'transparent') {
    return (
      <div
        className="absolute inset-0"
        style={{
          background: 'repeating-conic-gradient(rgba(255,255,255,0.08) 0% 25%, rgba(255,255,255,0.02) 0% 50%) 0 0 / 16px 16px',
          backgroundColor: '#111'
        }}
      />
    );
  }

  // Default: glow (Sonoma-style wallpaper feel)
  return (
    <div className="absolute inset-0" style={{ backgroundColor: '#050510' }}>
      {/* Main glow orb */}
      <div
        className="absolute rounded-full"
        style={{
          width: '70%',
          height: '90%',
          top: '5%',
          left: '15%',
          background: `radial-gradient(ellipse, ${glowColor}70 0%, ${glowColor}20 40%, transparent 70%)`,
          filter: 'blur(30px)',
        }}
      />
      {/* Secondary orb */}
      <div
        className="absolute rounded-full"
        style={{
          width: '40%',
          height: '60%',
          top: '20%',
          right: '5%',
          background: `radial-gradient(ellipse, ${glowColor}40 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }}
      />
      {/* Stars-like specks */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        opacity: 0.15,
      }} />
    </div>
  );
}
