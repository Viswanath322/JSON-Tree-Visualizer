import React from "react";

export default function JsonInput({ value, onChange, onVisualize, error }) {
  return (
    <div>
      <div className="field">
        <label>JSON Input</label>
        <textarea
          rows={22}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste JSON here"
        />
        {error ? <div className="error">{error}</div> : <div className="status">Valid JSON</div>}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn" onClick={onVisualize}>Visualize</button>
        <button className="btn" onClick={() => {
          try { onChange(JSON.stringify(JSON.parse(value), null, 2)); } catch {}
        }}>Format</button>
      </div>
    </div>
  );
}


