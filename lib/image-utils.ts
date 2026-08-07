import type { Invitation } from "@/types/invitation";

export interface ProcessedImage {
  dataUrl: string;
  width: number;
  height: number;
}

const MAX_INPUT_BYTES = 20 * 1024 * 1024; // guard before we even try to decode
const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.85;

/** Validates, downsizes and compresses an uploaded photo into a storable data URL. */
export async function processImageFile(
  file: File,
  maxDimension = 320,
  quality = 0.5,
): Promise<ProcessedImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please choose an image file (JPG, PNG, WEBP...).");
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error("That image is too large. Please choose a file under 20MB.");
  }

  const { source, width, height } = await loadImageSource(file);
  const scale = Math.min(1, maxDimension / Math.max(width, height));
  const targetWidth = Math.max(1, Math.round(width * scale));
  const targetHeight = Math.max(1, Math.round(height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser can't process images.");

  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);
  if ("close" in source) source.close();

  return { dataUrl: canvas.toDataURL("image/jpeg", quality), width: targetWidth, height: targetHeight };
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

/** Asynchronously downsizes and recompresses a dataURL image to fit browser URL length limits. */
export async function downsizeDataUrl(
  dataUrl: string,
  maxDimension: number,
  quality: number,
): Promise<string> {
  if (!dataUrl || !dataUrl.startsWith("data:image/")) return dataUrl;
  
  // If the base64 string is already small (e.g. less than 10KB), keep it as is.
  if (dataUrl.length < 15000) return dataUrl;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => {
      resolve(dataUrl);
    };
    img.src = dataUrl;
  });
}

/** Asynchronously scans all image fields in an invitation and downsamples any oversized Base64 data URLs. */
export async function compressInvitationImages(invitation: Invitation): Promise<Invitation> {
  const cloned = JSON.parse(JSON.stringify(invitation)) as Invitation;
  
  for (const block of cloned.blocks) {
    if (block.type === "hero") {
      block.content.backgroundImage = await downsizeDataUrl(block.content.backgroundImage, 480, 0.45);
    } else if (block.type === "photo-frame") {
      block.content.image = await downsizeDataUrl(block.content.image, 320, 0.5);
    } else if (block.type === "gallery") {
      for (const img of block.content.images) {
        img.url = await downsizeDataUrl(img.url, 240, 0.5);
      }
    } else if (block.type === "closing") {
      block.content.image = await downsizeDataUrl(block.content.image, 400, 0.45);
    } else if (block.type === "envelope") {
      block.content.image = await downsizeDataUrl(block.content.image, 120, 0.5);
    } else if (block.type === "scratch-card") {
      block.content.image = await downsizeDataUrl(block.content.image, 120, 0.5);
    } else if (block.type === "gift-reveal") {
      block.content.image = await downsizeDataUrl(block.content.image, 120, 0.5);
    }
  }
  
  return cloned;
}


