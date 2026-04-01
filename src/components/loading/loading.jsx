import React from 'react'
import loading from '../../../src/assets/heartbeat-animation.webp';
import './loading.css';
export const Loading = () => {
  return (
    <div className="loading-container">
        <img className="loading-image" src={loading} alt="loading" />
        <div className="loading-text">
            Loading...
        </div>
    </div>
  )
}
