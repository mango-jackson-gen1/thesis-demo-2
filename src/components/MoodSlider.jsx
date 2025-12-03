import React from "react";

export default function MoodSlider({ value, onChange, min = 0, max = 100 }) {
  return (
    <div className="mood-slider-container">
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Mood Slider"
      />
    </div>
  );
}
