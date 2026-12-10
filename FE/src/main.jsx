import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '../css/styles.css';
import '../css/app.css';
import './tailwind.css';
import './redesign.css';

createRoot(document.getElementById('root')).render(<App />);
