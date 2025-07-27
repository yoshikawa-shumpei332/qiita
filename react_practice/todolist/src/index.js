import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // グローバルなCSS
import App from './App'; // これからApp.jsにコードを書きます

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);