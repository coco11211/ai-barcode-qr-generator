# AI Barcode & QR Generator

A production-ready Windows 11 desktop application for generating high-quality QR codes and barcodes with AI-powered optimization.

## Features

- **QR Code Generation**: Create QR codes with customizable options
  - Multiple error correction levels (L, M, Q, H)
  - Custom colors (foreground and background)
  - Adjustable scale and margin
  - AI-powered optimization based on data length

- **Barcode Generation**: Support for multiple barcode formats
  - CODE128, CODE39, EAN-13, EAN-8, UPC, ITF-14, MSI, Pharmacode
  - Customizable dimensions and styling
  - Data validation for each format

- **Windows 11 Integration**
  - Native Windows 11 look and feel
  - System file dialogs for saving
  - Desktop shortcuts and Start Menu integration

- **Export Options**
  - PNG format for raster graphics
  - SVG format for vector graphics
  - Copy to clipboard functionality

- **History & Management**
  - Automatic history tracking (last 50 items)
  - Quick access to previously generated codes
  - One-click regeneration from history

## Installation

### Prerequisites
- Windows 11
- Node.js 18 or higher

### Development Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-barcode-qr-generator
```

2. Install dependencies:
```bash
npm install
```

3. Run in development mode:
```bash
npm run dev
```

### Building for Production

Build the Windows installer:
```bash
npm run package:win
```

This will create:
- NSIS installer in `release/` directory
- Portable executable version

## Usage

1. **Select Code Type**: Choose between QR Code or Barcode
2. **Enter Data**: Type or paste your data into the input field
3. **Customize Options**: Adjust colors, size, format, and other settings
4. **Generate**: Click the "Generate" button to create your code
5. **Export**: Save as PNG/SVG or copy to clipboard

### AI Optimization

For QR codes, click the "AI Optimize" button to automatically configure the best settings based on your data length and complexity.

## Technology Stack

- **Electron**: Cross-platform desktop framework
- **React**: UI library
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool
- **Zustand**: State management
- **QRCode.js**: QR code generation
- **JsBarcode**: Barcode generation

## Project Structure

```
ai-barcode-qr-generator/
├── electron/          # Electron main process
│   ├── main.ts       # Main process entry
│   └── preload.ts    # Preload script
├── src/              # React application
│   ├── components/   # React components
│   ├── utils/        # Utility functions
│   ├── types.ts      # TypeScript types
│   ├── store.ts      # State management
│   └── App.tsx       # Main app component
├── assets/           # Application assets
└── dist/             # Build output
```

## License

MIT

## Support

For issues and feature requests, please visit the GitHub repository.
