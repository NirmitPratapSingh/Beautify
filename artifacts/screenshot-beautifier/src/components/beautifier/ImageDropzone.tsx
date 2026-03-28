import { useStore } from '@/store/use-store';
import { useDropzone } from 'react-dropzone';
import { ImagePlus, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function ImageDropzone() {
  const { image, setImage, borderRadius } = useStore();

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
    return (
      <div className="relative group overflow-hidden" style={{ borderRadius }}>
        <img
          src={image}
          alt="Uploaded screenshot"
          className="w-full h-auto block"
          style={{ display: 'block', maxHeight: '80vh', objectFit: 'contain' }}
        />
        {/* Swap overlay */}
        <div
          {...getRootProps()}
          className="absolute inset-0 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity hide-on-export"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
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
        isDragActive ? 'bg-white/10' : 'hover:bg-white/[0.04]'
      )}
      style={{ minHeight: 180, padding: '10%' }}
    >
      <input {...getInputProps()} />
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center gap-4 text-center"
      >
        {/* Upload icon ring */}
        <div
          className={cn(
            'w-16 h-16 rounded-full flex items-center justify-center border-2 border-dashed transition-all',
            isDragActive ? 'border-white/60 bg-white/15 scale-110' : 'border-white/25 bg-white/8'
          )}
        >
          <Upload className={cn('w-6 h-6 transition-colors', isDragActive ? 'text-white/90' : 'text-white/50')} />
        </div>

        <div>
          <p className="text-white/80 font-semibold text-base mb-1">
            {isDragActive ? 'Drop to beautify' : 'Drop your screenshot here'}
          </p>
          <p className="text-white/35 text-sm">
            or click to browse &nbsp;·&nbsp; paste with ⌘V
          </p>
        </div>
      </motion.div>
    </div>
  );
}
