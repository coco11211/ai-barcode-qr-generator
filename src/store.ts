import { create } from 'zustand';
import { AppState, GeneratedCode } from './types';

export const useStore = create<AppState>((set) => ({
  codeType: 'qr',
  inputData: '',
  qrOptions: {
    errorCorrectionLevel: 'M',
    margin: 4,
    scale: 4,
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  },
  barcodeOptions: {
    format: 'CODE128',
    width: 2,
    height: 100,
    displayValue: true,
    fontSize: 20,
    margin: 10,
  },
  generatedCode: null,
  history: [],

  addToHistory: (code: GeneratedCode) =>
    set((state) => ({
      history: [code, ...state.history.slice(0, 49)], // Keep last 50
    })),

  clearHistory: () => set({ history: [] }),

  setCodeType: (type) => set({ codeType: type }),

  setInputData: (data) => set({ inputData: data }),

  setQROptions: (options) =>
    set((state) => ({
      qrOptions: { ...state.qrOptions, ...options },
    })),

  setBarcodeOptions: (options) =>
    set((state) => ({
      barcodeOptions: { ...state.barcodeOptions, ...options },
    })),

  setGeneratedCode: (code) => set({ generatedCode: code }),
}));
