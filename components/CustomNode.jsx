import React from "react";
import { Handle, Position } from "reactflow";
import { NODE_COLORS } from "../constants.js";

export default function CustomNode({ data }) {
  const palette = NODE_COLORS[data.kind];
  const ring = data.matched ? `0 0 0 3px ${NODE_COLORS.matched.ring}` : "none";
  return (
    <div
      style={{
        background: palette.bg,
        color: palette.text,
        border: `1px solid ${palette.border}`,
        borderRadius: 8,
        padding: 8,
        minWidth: 140,
        boxShadow: ring,
      }}
    >
      {data.showPath !== false && (
        <div style={{ fontSize: 12, opacity: 0.9, marginBottom: 4 }}>{data.path}</div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}>
        <strong>{data.kind.toUpperCase()}</strong>
        {data.key != null && <span>key: {data.key}</span>}
        {typeof data.index === "number" && <span>idx: {data.index}</span>}
      </div>
      {data.value !== undefined && (
        <div style={{ marginTop: 6, fontFamily: "monospace" }}>{String(data.value)}</div>
      )}
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}


