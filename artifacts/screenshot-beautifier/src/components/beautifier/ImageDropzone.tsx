import { useStore } from '@/store/use-store';
import { useDropzone } from 'react-dropzone';
import { Upload, ImagePlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function ImageDropzone() {
  const { image, setImage, borderRadius, imageScale } = useStore();

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  });

  if (image) {
    const scaled = imageScale !== 100;
    return (
      <div
        className="relative group overflow-hidden"
        style={{
          borderRadius,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: scaled ? 'transparent' : undefined,
        }}
      >
        <img
          src={image}
          alt="Uploaded screenshot"
          className="block"
          style={{
            width: `${imageScale}%`,
            height: 'auto',
            display: 'block',
            maxWidth: imageScale > 100 ? `${imageScale}%` : '100%',
          }}
        />
        {/* Swap overlay */}
        <div
          {...getRootProps()}
          className="absolute inset-0 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity hide-on-export"
          style={{ background: 'rgba(0,0,0,0.48)', backdropFilter: 'blur(8px)' }}
        >
          <input {...getInputProps()} />
          <div className="flex items-center gap-2 bg-white/90 text-gray-900 font-semibold text-sm px-5 py-2.5 rounded-full shadow-xl border border-black/[0.06]">
            <ImagePlus className="w-4 h-4" />
            Replace Image
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        'relative w-full flex flex-col items-center justify-center cursor-pointer transition-all duration-200 select-none',
        isDragActive ? 'bg-white/10' : 'hover:bg-white/[0.04]',
      )}
      style={{ minHeight: 200, padding: '10%' }}
    >
      <input {...getInputProps()} />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4 text-center"
      >
        {/* Upload icon ring */}
        <motion.div
          animate={isDragActive ? { scale: 1.12 } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className={cn(
            'w-16 h-16 rounded-full flex items-center justify-center border-2 border-dashed transition-colors',
            isDragActive ? 'border-white/70 bg-white/15' : 'border-white/30 bg-white/[0.06]',
          )}
        >
          <Upload className={cn('w-6 h-6 transition-colors', isDragActive ? 'text-white' : 'text-white/55')} />
        </motion.div>

        <div>
          <p className="text-white/85 font-semibold text-base mb-1">
            {isDragActive ? 'Drop to beautify' : 'Drop your screenshot here'}
          </p>
          <p className="text-white/35 text-sm">
            click to browse &nbsp;·&nbsp; paste with ⌘V
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex items-center gap-2 mt-1">
          {['PNG', 'JPG', 'GIF', 'WEBP'].map(t => (
            <span key={t} className="px-2 py-0.5 rounded-full bg-white/10 text-white/40 text-[10px] font-medium">{t}</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
