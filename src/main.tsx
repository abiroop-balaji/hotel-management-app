import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';  // your global styles

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    {/* 1. Add BrowserRouter here: */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
