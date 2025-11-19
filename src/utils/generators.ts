import QRCode from 'qrcode';
import JsBarcode from 'jsbarcode';
import { QROptions, BarcodeOptions } from '../types';

export async function generateQRCode(
  data: string,
  options: QROptions
): Promise<string> {
  try {
    const canvas = document.createElement('canvas');
    await QRCode.toCanvas(canvas, data, {
      errorCorrectionLevel: options.errorCorrectionLevel,
      margin: options.margin,
      scale: options.scale,
      color: {
        dark: options.color.dark,
        light: options.color.light,
      },
    });
    return canvas.toDataURL('image/png');
  } catch (error) {
    throw new Error(`Failed to generate QR code: ${error}`);
  }
}

export function generateBarcode(
  data: string,
  options: BarcodeOptions
): string {
  try {
    const canvas = document.createElement('canvas');
    JsBarcode(canvas, data, {
      format: options.format,
      width: options.width,
      height: options.height,
      displayValue: options.displayValue,
      fontSize: options.fontSize,
      margin: options.margin,
    });
    return canvas.toDataURL('image/png');
  } catch (error) {
    throw new Error(`Failed to generate barcode: ${error}`);
  }
}

export function downloadImage(dataUrl: string, fileName: string) {
  const link = document.createElement('a');
  link.download = fileName;
  link.href = dataUrl;
  link.click();
}

export async function saveToFile(
  dataUrl: string,
  fileName: string,
  fileType: string
) {
  if (window.electronAPI) {
    return await window.electronAPI.saveFile(dataUrl, fileName, fileType);
  } else {
    // Fallback for web version
    downloadImage(dataUrl, fileName);
    return { success: true };
  }
}

export function convertToSVG(dataUrl: string): string {
  // This is a simplified SVG conversion
  // In production, you might want to use a proper library
  const img = new Image();
  img.src = dataUrl;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
     width="${img.width}" height="${img.height}">
  <image xlink:href="${dataUrl}" width="${img.width}" height="${img.height}"/>
</svg>`;
}

export function aiOptimizeQROptions(dataLength: number): Partial<QROptions> {
  // AI-powered optimization based on data length and use case
  if (dataLength < 50) {
    return {
      errorCorrectionLevel: 'L',
      scale: 4,
      margin: 2,
    };
  } else if (dataLength < 200) {
    return {
      errorCorrectionLevel: 'M',
      scale: 5,
      margin: 3,
    };
  } else if (dataLength < 500) {
    return {
      errorCorrectionLevel: 'Q',
      scale: 6,
      margin: 4,
    };
  } else {
    return {
      errorCorrectionLevel: 'H',
      scale: 8,
      margin: 4,
    };
  }
}

export function validateBarcodeData(
  data: string,
  format: string
): { valid: boolean; error?: string } {
  if (!data) {
    return { valid: false, error: 'Data cannot be empty' };
  }

  switch (format) {
    case 'EAN13':
      if (!/^\d{12,13}$/.test(data)) {
        return { valid: false, error: 'EAN13 requires 12-13 digits' };
      }
      break;
    case 'EAN8':
      if (!/^\d{7,8}$/.test(data)) {
        return { valid: false, error: 'EAN8 requires 7-8 digits' };
      }
      break;
    case 'UPC':
      if (!/^\d{11,12}$/.test(data)) {
        return { valid: false, error: 'UPC requires 11-12 digits' };
      }
      break;
    case 'CODE39':
      if (!/^[0-9A-Z\-. $/+%]+$/.test(data)) {
        return {
          valid: false,
          error: 'CODE39 supports only uppercase letters, digits, and special characters',
        };
      }
      break;
  }

  return { valid: true };
}
