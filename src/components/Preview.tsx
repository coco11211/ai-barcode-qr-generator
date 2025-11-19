import React, { useState } from 'react';
import { useStore } from '../store';
import { saveToFile } from '../utils/generators';
import './Preview.css';

const Preview: React.FC = () => {
  const { generatedCode, codeType, inputData } = useStore();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (format: 'png' | 'svg' | 'pdf') => {
    if (!generatedCode) return;

    setIsSaving(true);
    try {
      const fileName = `${codeType}-${Date.now()}.${format}`;
      await saveToFile(generatedCode, fileName, format);
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyImage = async () => {
    if (!generatedCode) return;

    try {
      const response = await fetch(generatedCode);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
    } catch (error) {
      console.error('Copy error:', error);
    }
  };

  if (!generatedCode) {
    return (
      <div className="preview">
        <div className="preview-empty">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="3"
              width="7"
              height="7"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="14"
              y="3"
              width="7"
              height="7"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="3"
              y="14"
              width="7"
              height="7"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect x="16" y="16" width="2" height="2" fill="currentColor" />
            <rect x="19" y="16" width="2" height="2" fill="currentColor" />
            <rect x="16" y="19" width="2" height="2" fill="currentColor" />
          </svg>
          <p>Generate a code to see the preview</p>
        </div>
      </div>
    );
  }

  return (
    <div className="preview">
      <div className="preview-container">
        <div className="preview-image">
          <img src={generatedCode} alt="Generated code" />
        </div>

        <div className="preview-actions">
          <button className="action-btn" onClick={() => handleSave('png')} disabled={isSaving}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Save PNG
          </button>

          <button className="action-btn" onClick={() => handleSave('svg')} disabled={isSaving}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Save SVG
          </button>

          <button className="action-btn" onClick={handleCopyImage}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect
                x="9"
                y="9"
                width="13"
                height="13"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            Copy
          </button>
        </div>

        <div className="preview-info">
          <div className="info-item">
            <span className="label">Type:</span>
            <span className="value">{codeType === 'qr' ? 'QR Code' : 'Barcode'}</span>
          </div>
          <div className="info-item">
            <span className="label">Data:</span>
            <span className="value truncate">{inputData}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preview;
