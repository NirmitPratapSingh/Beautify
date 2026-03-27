import { useStore, GRADIENT_PRESETS } from '@/store/use-store';
import { CodeRenderer } from './CodeRenderer';
import { ImageDropzone } from './ImageDropzone';

function WallpaperLayer({ store }: { store: ReturnType<typeof useStore> }) {
  if (store.background === 'transparent') {
    return (
      <div className="absolute inset-0" style={{ background: '#111', backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
    );
  }
  if (store.background === 'solid') {
    return <div className="absolute inset-0" style={{ backgroundColor: store.solidColor }} />;
  }
  if (store.background === 'mesh') {
    return (
      <div className="absolute inset-0" style={{
        backgroundColor: '#080818',
        backgroundImage: [
          `radial-gradient(ellipse at 30% 40%, ${store.solidColor}55 0%, transparent 60%)`,
          `radial-gradient(ellipse at 70% 60%, ${store.solidColor}30 0%, transparent 50%)`,
        ].join(','),
      }} />
    );
  }
  // gradient
  let bg: string;
  if (store.gradientPresetId === 'custom') {
    bg = store.customGradient;
  } else {
    const preset = GRADIENT_PRESETS.find(p => p.id === store.gradientPresetId);
    bg = preset?.stops ?? 'linear-gradient(135deg, #374151 0%, #6b7280 100%)';
  }
  return <div className="absolute inset-0" style={{ background: bg }} />;
}

export function MacBookFrame() {
  const store = useStore();

  return (
    <div className="w-full flex flex-col items-center">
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

        {/* Screen */}
        <div className="relative w-full overflow-hidden rounded-sm" style={{ aspectRatio: '16/10' }}>
          {/* Wallpaper */}
          <WallpaperLayer store={store} />

          {/* Content window inside macbook */}
          <div className="absolute inset-0 flex items-center justify-center p-[8%]">
            <div
              className="relative w-full overflow-hidden"
              style={{
                borderRadius: store.borderRadius,
                boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.10), inset 0 1px 0 rgba(255,255,255,0.15)',
              }}
            >
              {store.reflection && (
                <div
                  className="absolute inset-0 z-20 pointer-events-none"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 50%, transparent 80%)', borderRadius: store.borderRadius }}
                />
              )}
              <div className="relative z-10">
                {store.mode === 'image' ? <ImageDropzone /> : <CodeRenderer />}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hinge */}
      <div className="w-full h-2.5 relative" style={{ background: 'linear-gradient(180deg, #1a1a1a 0%, #3a3a3a 50%, #2a2a2a 100%)' }}>
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-24 h-full bg-[#333] rounded-b-sm" />
      </div>

      {/* Base */}
      <div className="w-[108%] -ml-[4%] h-4 rounded-b-xl" style={{ background: 'linear-gradient(180deg, #c8c8c8 0%, #b0b0b0 100%)', boxShadow: '0 4px 20px rgba(0,0,0,0.25)' }}>
        <div className="mx-auto w-20 h-2.5 mt-0.5 rounded-b-lg bg-[#bbb]/60" />
      </div>
    </div>
  );
}
