# Build Instructions for Windows 11

## Prerequisites

Before building the application, ensure you have:

1. **Node.js** (v18 or higher) - [Download from nodejs.org](https://nodejs.org/)
2. **npm** (comes with Node.js)
3. **Git** (optional, for cloning)
4. **Windows 11** operating system

## Installation Steps

### 1. Install Dependencies

Open PowerShell or Command Prompt in the project directory and run:

```bash
npm install
```

If you encounter any issues, try:
```bash
npm install --legacy-peer-deps
```

### 2. Development Mode

To run the application in development mode with hot reload:

```bash
npm run dev
```

This will:
- Start the Vite dev server on port 5173
- Launch Electron with DevTools open
- Enable hot module replacement

### 3. Build for Production

To create a production build:

```bash
npm run build
```

This compiles:
- React application (via Vite)
- Electron main process (via TypeScript compiler)

### 4. Package for Windows

To create distributable Windows installers:

```bash
npm run package:win
```

This creates:
- **NSIS Installer** (`.exe`) - Full installer with uninstaller
- **Portable Version** (`.exe`) - Standalone executable

Output files are in the `release/` directory.

## Build Outputs

After running `npm run package:win`, you'll find:

```
release/
├── AI Barcode & QR Generator Setup 1.0.0.exe  (NSIS Installer)
├── AI Barcode & QR Generator 1.0.0.exe        (Portable)
└── win-unpacked/                               (Unpacked files)
```

### NSIS Installer
- Allows user to choose installation directory
- Creates desktop shortcut
- Adds to Start Menu
- Includes uninstaller

### Portable Version
- Single executable file
- No installation required
- Run from any location (USB drive, network share, etc.)

## Troubleshooting

### Issue: npm install fails

**Solution 1**: Clear npm cache
```bash
npm cache clean --force
npm install
```

**Solution 2**: Delete node_modules and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Electron fails to download

**Solution**: Use a proxy or try offline installation
```bash
npm config set proxy http://your-proxy:port
npm install
```

### Issue: Build fails on Windows

**Solution**: Ensure you have Visual C++ Build Tools installed
- Download from: https://visualstudio.microsoft.com/downloads/
- Install "Desktop development with C++"

### Issue: Application won't start

**Solution**: Check that all files are in the correct locations
```bash
npm run build
npm start
```

## Code Signing (Optional)

For production releases, you should sign your application:

1. Obtain a code signing certificate
2. Configure electron-builder in `package.json`:

```json
"win": {
  "certificateFile": "path/to/cert.pfx",
  "certificatePassword": "password"
}
```

## Environment Variables

You can set environment variables for different builds:

- `NODE_ENV=development` - Development mode
- `NODE_ENV=production` - Production mode

## Performance Optimization

The application is already optimized for production:
- Minified JavaScript bundles
- Tree-shaken dependencies
- Optimized React production build
- Compressed assets

## Distribution

Once built, you can distribute:

1. **Installer** - Upload to website or software repositories
2. **Portable** - Share via download link or USB
3. **Microsoft Store** - Package as MSIX (requires additional setup)

## Updates

To enable auto-updates:

1. Configure `electron-updater`
2. Set up update server
3. Sign your code
4. Configure update URL in package.json

## Support

For build issues:
- Check the GitHub Issues page
- Review the error logs in `npm-debug.log`
- Ensure all dependencies are compatible

---

**Built with:** Electron 28.x, React 18.x, Vite 5.x, TypeScript 5.x
