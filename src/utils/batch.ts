import { generateQRCode, generateBarcode } from './generators';
import { QROptions, BarcodeOptions, CodeType } from '../types';

export interface BatchItem {
  data: string;
  fileName?: string;
}

export interface BatchResult {
  success: boolean;
  data: string;
  imageUrl?: string;
  error?: string;
  fileName: string;
}

export async function batchGenerate(
  items: BatchItem[],
  codeType: CodeType,
  options: QROptions | BarcodeOptions
): Promise<BatchResult[]> {
  const results: BatchResult[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    try {
      let imageUrl: string;

      if (codeType === 'qr') {
        imageUrl = await generateQRCode(item.data, options as QROptions);
      } else {
        imageUrl = generateBarcode(item.data, options as BarcodeOptions);
      }

      results.push({
        success: true,
        data: item.data,
        imageUrl,
        fileName: item.fileName || `${codeType}-${i + 1}`,
      });
    } catch (error) {
      results.push({
        success: false,
        data: item.data,
        error: (error as Error).message,
        fileName: item.fileName || `${codeType}-${i + 1}`,
      });
    }
  }

  return results;
}

export function parseCSV(csvContent: string): BatchItem[] {
  const lines = csvContent.split('\n').filter((line) => line.trim());
  const items: BatchItem[] = [];

  for (const line of lines) {
    const parts = line.split(',').map((part) => part.trim());
    if (parts[0]) {
      items.push({
        data: parts[0],
        fileName: parts[1],
      });
    }
  }

  return items;
}
