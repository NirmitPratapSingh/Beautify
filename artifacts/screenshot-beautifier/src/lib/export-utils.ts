import { toPng, toBlob } from 'html-to-image';
import { format } from 'date-fns';

interface ExportDimensions {
  width: number;
  height: number;
}

export async function exportToImage(
  element: HTMLElement,
  copyToClipboard = false,
  targetDimensions: ExportDimensions | null = null
) {
  // Wait for any layout shifts / repaints
  await new Promise(r => setTimeout(r, 80));

  const options: Parameters<typeof toPng>[1] = {
    pixelRatio: 3,
    skipFonts: false,
    filter: (node) => {
      if (node instanceof Element) {
        return !node.classList?.contains('hide-on-export');
      }
      return true;
    },
  };

  if (targetDimensions) {
    options.width = targetDimensions.width;
    options.height = targetDimensions.height;
    options.style = {
      width: `${targetDimensions.width}px`,
      height: `${targetDimensions.height}px`,
    };
    options.pixelRatio = 2;
  }

  try {
    if (copyToClipboard) {
      const blob = await toBlob(element, options);
      if (!blob) throw new Error('Failed to generate blob');
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      return true;
    } else {
      const dataUrl = await toPng(element, options);
      const link = document.createElement('a');
      const timestamp = format(new Date(), 'yyyyMMdd_HHmmss');
      link.download = `beautified_${timestamp}.png`;
      link.href = dataUrl;
      link.click();
      return true;
    }
  } catch (error) {
    console.error('Export failed:', error);
    throw error;
  }
}
