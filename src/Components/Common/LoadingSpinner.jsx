import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ 
  size = 'md',
  color = 'primary',
  fullPage = false,
  text = 'Loading...'
}) => {
  return (
    <div className={`spinner-container ${fullPage ? 'spinner-fullpage' : ''}`}>
      <div className={`spinner spinner-${size} spinner-${color}`}></div>
      {text && <p className="spinner-text">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
