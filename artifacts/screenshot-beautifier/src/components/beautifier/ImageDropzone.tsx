import { useStore } from '@/store/use-store';
import { useDropzone } from 'react-dropzone';
import { ImagePlus, UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function ImageDropzone() {
  const { image, setImage } = useStore();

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
      <div className="relative group overflow-hidden">
        <img
          src={image}
          alt="Uploaded screenshot"
          className="w-full h-auto block max-h-[70vh] object-contain"
        />
        <div
          {...getRootProps()}
          className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer hide-on-export backdrop-blur-sm"
        >
          <input {...getInputProps()} />
          <div className="flex items-center gap-2 bg-white/90 text-gray-900 font-medium text-sm px-4 py-2 rounded-full shadow-lg border border-black/[0.08]">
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
        "relative w-full min-h-[200px] flex flex-col items-center justify-center cursor-pointer transition-all duration-200 p-10",
        isDragActive ? "bg-blue-50/20" : "hover:bg-white/5"
      )}
    >
      <input {...getInputProps()} />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <div
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center border-2 border-dashed transition-all duration-200",
            isDragActive
              ? "bg-blue-500/20 border-blue-400"
              : "bg-white/10 border-white/30"
          )}
        >
          <UploadCloud className={cn("w-6 h-6 transition-colors", isDragActive ? "text-blue-300" : "text-white/60")} />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white mb-1">
            {isDragActive ? "Drop it here" : "Drop a screenshot here"}
          </h3>
          <p className="text-white/40 text-sm">
            or click to browse · paste with ⌘V
          </p>
        </div>
      </motion.div>
    </div>
  );
}
