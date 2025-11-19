import React from 'react';
import { useStore } from '../store';
import './History.css';

const History: React.FC = () => {
  const { history, clearHistory, setInputData, setCodeType, setGeneratedCode } = useStore();

  const handleHistoryClick = (item: any) => {
    setCodeType(item.type);
    setInputData(item.data);
    setGeneratedCode(item.imageUrl);
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="history">
      <div className="history-header">
        <h2>History</h2>
        {history.length > 0 && (
          <button className="clear-btn" onClick={clearHistory}>
            Clear
          </button>
        )}
      </div>

      <div className="history-list">
        {history.length === 0 ? (
          <div className="history-empty">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M12 6v6l4 2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <p>No history yet</p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="history-item"
              onClick={() => handleHistoryClick(item)}
            >
              <div className="history-preview">
                <img src={item.imageUrl} alt="Preview" />
              </div>
              <div className="history-details">
                <div className="history-type">
                  {item.type === 'qr' ? 'QR Code' : 'Barcode'}
                </div>
                <div className="history-data">{item.data}</div>
                <div className="history-time">{formatTimestamp(item.timestamp)}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
