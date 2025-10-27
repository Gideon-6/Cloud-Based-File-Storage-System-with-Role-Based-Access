import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Imports base body/font styles
import App from './App';
import './amplify'; // Imports Amplify configuration

// We must also import the main component styles (App.css) here 
// to ensure the application's overall layout and styles are loaded.
import './App.css'; 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
