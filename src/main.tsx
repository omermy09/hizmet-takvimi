import React from 'react';
import { Capacitor } from '@capacitor/core';
import { createRoot } from 'react-dom/client';
import App from './App';
import './style.css';
import './overlap-fixes.css';

if ('serviceWorker' in navigator && import.meta.env.PROD && !Capacitor.isNativePlatform()) window.addEventListener('load', () => navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`));
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
