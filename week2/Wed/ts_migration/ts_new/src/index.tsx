import React from 'react';
import ReactDOM from 'react-dom/client';
import SimpleReactApp from './SimpleReactApp';

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <SimpleReactApp />
    </React.StrictMode>
  );
}
