import { useStore } from '@/store/use-store';
import { useDropzone } from 'react-dropzone';
import { ImagePlus, UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function ImageDropzone() {
  const { image, setImage, borderRadius } = useStore();

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false
  });

  if (image) {
    return (
      <div 
        className="relative z-10 overflow-hidden shadow-2xl group"
        style={{ borderRadius }}
      >
        <img 
          src={image} 
          alt="Uploaded screenshot" 
          className="w-full h-auto object-cover block"
        />
        
        {/* Hover overlay to change image */}
        <div 
          {...getRootProps()}
          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer hide-on-export backdrop-blur-sm"
        >
          <input {...getInputProps()} />
          <div className="bg-white/10 border border-white/20 px-4 py-2 rounded-full flex items-center gap-2 text-white font-medium shadow-xl">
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
        "relative z-10 w-full max-w-2xl aspect-video border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all bg-white/5 backdrop-blur-sm",
        isDragActive ? "border-primary bg-primary/10 scale-[1.02]" : "border-white/20 hover:border-white/40 hover:bg-white/10"
      )}
    >
      <input {...getInputProps()} />
      <motion.div 
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center gap-4 text-center p-6"
      >
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center shadow-lg">
          <UploadCloud className="w-8 h-8 text-white/80" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">Upload a screenshot</h3>
          <p className="text-zinc-400 text-sm max-w-xs">
            Drag and drop an image here, or click to browse your files. Paste from clipboard (Cmd+V) coming soon.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
