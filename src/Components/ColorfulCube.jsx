import React from 'react';
import './ColorfulCube.css';

export default function ColorfulCube() {
  return (
    <div className="cube-wrapper">
      <div className="cube">
        <div className="cube-face front"></div>
        <div className="cube-face back"></div>
        <div className="cube-face right"></div>
        <div className="cube-face left"></div>
        <div className="cube-face top"></div>
        <div className="cube-face bottom"></div>
      </div>
    </div>
  );
}
