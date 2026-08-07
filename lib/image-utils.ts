export interface ProcessedImage {
  dataUrl: string;
  width: number;
  height: number;
}

const MAX_INPUT_BYTES = 20 * 1024 * 1024; // guard before we even try to decode
const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.85;

/** Validates, downsizes and compresses an uploaded photo into a storable data URL. */
export async function processImageFile(file: File): Promise<ProcessedImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file (JPG, PNG, WEBP...).");
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error("That image is too large. Please choose a file under 20MB.");
  }

  const { source, width, height } = await loadImageSource(file);
  const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
  const targetWidth = Math.max(1, Math.round(width * scale));
  const targetHeight = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser can't process images.");

  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);
  if ("close" in source) source.close();

  return { dataUrl: canvas.toDataURL("image/jpeg", JPEG_QUALITY), width: targetWidth, height: targetHeight };
}

async function loadImageSource(
  file: File,
): Promise<{ source: CanvasImageSource; width: number; height: number }> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      return { source: bitmap, width: bitmap.width, height: bitmap.height };
    } catch {
      // Some browsers can't decode every format via createImageBitmap — fall back below.
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not read this image."));
      el.src = url;
    });
    return { source: img, width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}
