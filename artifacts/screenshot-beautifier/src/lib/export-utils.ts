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
  // Let the DOM settle
  await new Promise(r => setTimeout(r, 120));

  // Compute pixelRatio so output matches target dimensions exactly.
  // Since the canvas element already has the correct CSS aspect-ratio,
  // scaling by width ratio gives exactly targetDimensions pixels.
  const rect = element.getBoundingClientRect();
  const pixelRatio = targetDimensions
    ? targetDimensions.width / rect.width
    : 3; // 3× for "auto" = crisp high-res

  const options: Parameters<typeof toPng>[1] = {
    pixelRatio: Math.max(pixelRatio, 1),
    skipFonts: false,
    cacheBust: true,
    filter: (node) => {
      if (node instanceof Element) {
        return !node.classList?.contains('hide-on-export');
      }
      return true;
    },
  };

  try {
    if (copyToClipboard) {
      const blob = await toBlob(element, options);
      if (!blob) throw new Error('Failed to generate blob');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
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
