export type CodeType = 'qr' | 'barcode';

export type BarcodeFormat =
  | 'CODE128'
  | 'CODE39'
  | 'EAN13'
  | 'EAN8'
  | 'UPC'
  | 'ITF14'
  | 'MSI'
  | 'pharmacode';

export interface QROptions {
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  margin: number;
  scale: number;
  color: {
    dark: string;
    light: string;
  };
}

export interface BarcodeOptions {
  format: BarcodeFormat;
  width: number;
  height: number;
  displayValue: boolean;
  fontSize: number;
  margin: number;
}

export interface GeneratedCode {
  id: string;
  type: CodeType;
  data: string;
  imageUrl: string;
  timestamp: number;
  options: QROptions | BarcodeOptions;
}

export interface AppState {
  codeType: CodeType;
  inputData: string;
  qrOptions: QROptions;
  barcodeOptions: BarcodeOptions;
  generatedCode: string | null;
  history: GeneratedCode[];
  addToHistory: (code: GeneratedCode) => void;
  clearHistory: () => void;
  setCodeType: (type: CodeType) => void;
  setInputData: (data: string) => void;
  setQROptions: (options: Partial<QROptions>) => void;
  setBarcodeOptions: (options: Partial<BarcodeOptions>) => void;
  setGeneratedCode: (code: string | null) => void;
}

declare global {
  interface Window {
    electronAPI: {
      saveFile: (data: string, fileName: string, fileType: string) => Promise<any>;
      getAppVersion: () => Promise<string>;
      getAppPath: () => Promise<string>;
    };
  }
}
