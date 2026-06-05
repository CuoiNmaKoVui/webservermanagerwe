import React, { useEffect } from 'react';

import './App.css';

declare global {
  interface Window {
    initializeSportx?: () => void;
  }
}

function App() {
  useEffect(() => {
    if (typeof window.initializeSportx === 'function') {
      window.initializeSportx();
    }

    window.dispatchEvent(new Event('sportx:mount'));
  }, []);

  return (
    <div id="sportx-app" className="sportx-react-host">
      <div className="sportx-preloader" aria-live="polite">
        <div className="sportx-preloader__spinner"></div>
        <p>Loading SPORTX premium storefront...</p>
      </div>
    </div>
  );
}

export default App;