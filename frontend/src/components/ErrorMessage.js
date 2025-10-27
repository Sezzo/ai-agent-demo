import React from 'react';
import './ErrorMessage.css';

function ErrorMessage({ message }) {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h3>Error Loading News</h3>
      <p>{message}</p>
      <p className="error-hint">Please try refreshing the page or check your connection.</p>
    </div>
  );
}

export default ErrorMessage;
