import React, { useState } from 'react';
import { useStore } from '../store';
import { generateQRCode, generateBarcode, aiOptimizeQROptions, validateBarcodeData } from '../utils/generators';
import './Generator.css';

const Generator: React.FC = () => {
  const {
    codeType,
    inputData,
    qrOptions,
    barcodeOptions,
    setCodeType,
    setInputData,
    setGeneratedCode,
    setQROptions,
    addToHistory,
  } = useStore();

  const [error, setError] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setError('');

    if (!inputData.trim()) {
      setError('Please enter data to generate');
      return;
    }

    setIsGenerating(true);

    try {
      let imageUrl: string;

      if (codeType === 'qr') {
        imageUrl = await generateQRCode(inputData, qrOptions);
      } else {
        const validation = validateBarcodeData(inputData, barcodeOptions.format);
        if (!validation.valid) {
          setError(validation.error || 'Invalid barcode data');
          setIsGenerating(false);
          return;
        }
        imageUrl = generateBarcode(inputData, barcodeOptions);
      }

      setGeneratedCode(imageUrl);

      addToHistory({
        id: Date.now().toString(),
        type: codeType,
        data: inputData,
        imageUrl,
        timestamp: Date.now(),
        options: codeType === 'qr' ? qrOptions : barcodeOptions,
      });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAIOptimize = () => {
    if (codeType === 'qr') {
      const optimized = aiOptimizeQROptions(inputData.length);
      setQROptions(optimized);
      setError('');
    }
  };

  return (
    <div className="generator">
      <div className="section-header">
        <h2>Generator</h2>
      </div>

      <div className="type-selector">
        <button
          className={`type-btn ${codeType === 'qr' ? 'active' : ''}`}
          onClick={() => setCodeType('qr')}
        >
          QR Code
        </button>
        <button
          className={`type-btn ${codeType === 'barcode' ? 'active' : ''}`}
          onClick={() => setCodeType('barcode')}
        >
          Barcode
        </button>
      </div>

      <div className="input-section">
        <label htmlFor="data-input">
          {codeType === 'qr' ? 'Text or URL' : 'Barcode Data'}
        </label>
        <textarea
          id="data-input"
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
          placeholder={
            codeType === 'qr'
              ? 'Enter text, URL, or any data...'
              : 'Enter numeric or alphanumeric data...'
          }
          rows={4}
        />
        <div className="char-count">
          {inputData.length} characters
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="action-buttons">
        <button
          className="btn-primary"
          onClick={handleGenerate}
          disabled={isGenerating || !inputData.trim()}
        >
          {isGenerating ? 'Generating...' : 'Generate'}
        </button>
        {codeType === 'qr' && (
          <button
            className="btn-secondary"
            onClick={handleAIOptimize}
            disabled={!inputData.trim()}
          >
            AI Optimize
          </button>
        )}
      </div>
    </div>
  );
};

export default Generator;
