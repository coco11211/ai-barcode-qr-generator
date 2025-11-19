import React from 'react';
import { useStore } from '../store';
import './OptionsPanel.css';

const OptionsPanel: React.FC = () => {
  const { codeType, qrOptions, barcodeOptions, setQROptions, setBarcodeOptions } = useStore();

  if (codeType === 'qr') {
    return (
      <div className="options-panel">
        <div className="section-header">
          <h2>QR Code Options</h2>
        </div>

        <div className="option-group">
          <label>Error Correction</label>
          <select
            value={qrOptions.errorCorrectionLevel}
            onChange={(e) =>
              setQROptions({
                errorCorrectionLevel: e.target.value as 'L' | 'M' | 'Q' | 'H',
              })
            }
          >
            <option value="L">Low (7%)</option>
            <option value="M">Medium (15%)</option>
            <option value="Q">Quartile (25%)</option>
            <option value="H">High (30%)</option>
          </select>
        </div>

        <div className="option-group">
          <label>Scale</label>
          <input
            type="range"
            min="2"
            max="10"
            value={qrOptions.scale}
            onChange={(e) => setQROptions({ scale: Number(e.target.value) })}
          />
          <span className="value">{qrOptions.scale}</span>
        </div>

        <div className="option-group">
          <label>Margin</label>
          <input
            type="range"
            min="0"
            max="8"
            value={qrOptions.margin}
            onChange={(e) => setQROptions({ margin: Number(e.target.value) })}
          />
          <span className="value">{qrOptions.margin}</span>
        </div>

        <div className="option-group">
          <label>Foreground Color</label>
          <div className="color-input">
            <input
              type="color"
              value={qrOptions.color.dark}
              onChange={(e) =>
                setQROptions({
                  color: { ...qrOptions.color, dark: e.target.value },
                })
              }
            />
            <span>{qrOptions.color.dark}</span>
          </div>
        </div>

        <div className="option-group">
          <label>Background Color</label>
          <div className="color-input">
            <input
              type="color"
              value={qrOptions.color.light}
              onChange={(e) =>
                setQROptions({
                  color: { ...qrOptions.color, light: e.target.value },
                })
              }
            />
            <span>{qrOptions.color.light}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="options-panel">
      <div className="section-header">
        <h2>Barcode Options</h2>
      </div>

      <div className="option-group">
        <label>Format</label>
        <select
          value={barcodeOptions.format}
          onChange={(e) => setBarcodeOptions({ format: e.target.value as any })}
        >
          <option value="CODE128">CODE128</option>
          <option value="CODE39">CODE39</option>
          <option value="EAN13">EAN-13</option>
          <option value="EAN8">EAN-8</option>
          <option value="UPC">UPC</option>
          <option value="ITF14">ITF-14</option>
          <option value="MSI">MSI</option>
          <option value="pharmacode">Pharmacode</option>
        </select>
      </div>

      <div className="option-group">
        <label>Width</label>
        <input
          type="range"
          min="1"
          max="5"
          step="0.5"
          value={barcodeOptions.width}
          onChange={(e) => setBarcodeOptions({ width: Number(e.target.value) })}
        />
        <span className="value">{barcodeOptions.width}</span>
      </div>

      <div className="option-group">
        <label>Height</label>
        <input
          type="range"
          min="30"
          max="200"
          value={barcodeOptions.height}
          onChange={(e) => setBarcodeOptions({ height: Number(e.target.value) })}
        />
        <span className="value">{barcodeOptions.height}px</span>
      </div>

      <div className="option-group">
        <label>Font Size</label>
        <input
          type="range"
          min="10"
          max="30"
          value={barcodeOptions.fontSize}
          onChange={(e) => setBarcodeOptions({ fontSize: Number(e.target.value) })}
        />
        <span className="value">{barcodeOptions.fontSize}px</span>
      </div>

      <div className="option-group">
        <label>Margin</label>
        <input
          type="range"
          min="0"
          max="20"
          value={barcodeOptions.margin}
          onChange={(e) => setBarcodeOptions({ margin: Number(e.target.value) })}
        />
        <span className="value">{barcodeOptions.margin}px</span>
      </div>

      <div className="option-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={barcodeOptions.displayValue}
            onChange={(e) => setBarcodeOptions({ displayValue: e.target.checked })}
          />
          <span>Display Value</span>
        </label>
      </div>
    </div>
  );
};

export default OptionsPanel;
