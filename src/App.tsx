import React from 'react';
import Header from './components/Header';
import Generator from './components/Generator';
import Preview from './components/Preview';
import History from './components/History';
import OptionsPanel from './components/OptionsPanel';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <div className="left-panel">
          <Generator />
          <OptionsPanel />
        </div>
        <div className="center-panel">
          <Preview />
        </div>
        <div className="right-panel">
          <History />
        </div>
      </div>
    </div>
  );
}

export default App;
