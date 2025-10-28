import { useMemo } from "react";

let nodeAutoId = 0;
const genId = () => `n_${++nodeAutoId}`;

const kindOf = (value) => {
  if (Array.isArray(value)) return "array";
  if (value !== null && typeof value === "object") return "object";
  return "primitive";
};

// Measure how wide a subtree should be, in layout units (min 1)
function measureWidth(value) {
  const k = kindOf(value);
  if (k === "primitive") return 1;
  if (k === "object") {
    const keys = Object.keys(value);
    if (keys.length === 0) return 1;
    return keys.map((key) => measureWidth(value[key])).reduce((a, b) => a + b, 0);
  }
  // array
  if (value.length === 0) return 1;
  return value.map((v) => measureWidth(v)).reduce((a, b) => a + b, 0);
}

// Position nodes using measured widths so siblings don't overlap
function positionTree(value, path, depth, leftUnitX, unitWidth, levelHeight) {
  const nodes = [];
  const edges = [];

  const k = kindOf(value);
  const subtreeUnits = measureWidth(value);
  const centerUnits = leftUnitX + subtreeUnits / 2;
  const thisId = genId();
  const data = { id: thisId, path, kind: k };
  if (k === "primitive") data.value = value;

  nodes.push({
    id: thisId,
    type: "customNode",
    data,
    position: { x: centerUnits * unitWidth, y: depth * levelHeight },
  });

  if (k === "object") {
    const keys = Object.keys(value);
    let cursor = leftUnitX;
    keys.forEach((key) => {
      const child = value[key];
      const w = measureWidth(child);
      const childPath = path === "$" ? `$.${key}` : `${path}.${key}`;
      const r = positionTree(child, childPath, depth + 1, cursor, unitWidth, levelHeight);
      if (r.nodes[0]) r.nodes[0].data.key = key;
      nodes.push(...r.nodes);
      edges.push(...r.edges, { id: `${thisId}->${r.nodes[0].id}`, source: thisId, target: r.nodes[0].id });
      cursor += w;
    });
  } else if (k === "array") {
    let cursor = leftUnitX;
    value.forEach((child, idx) => {
      const w = measureWidth(child);
      const childPath = `${path}[${idx}]`;
      const r = positionTree(child, childPath, depth + 1, cursor, unitWidth, levelHeight);
      if (r.nodes[0]) r.nodes[0].data.index = idx;
      nodes.push(...r.nodes);
      edges.push(...r.edges, { id: `${thisId}->${r.nodes[0].id}`, source: thisId, target: r.nodes[0].id });
      cursor += w;
    });
  }

  return { nodes, edges, widthUnits: subtreeUnits };
}

export function useJsonTree(value, searchPath, showPaths = true) {
  return useMemo(() => {
    nodeAutoId = 0;
    if (value == null) return { nodes: [], edges: [] };
    const unitWidth = 220;
    const levelHeight = 140;
    const laid = positionTree(value, "$", 0, 0, unitWidth, levelHeight);
    // center horizontally around 0
    const totalWidthPx = laid.widthUnits * unitWidth;
    const shiftX = -totalWidthPx / 2;
    const base = {
      nodes: laid.nodes.map((n) => ({ ...n, data: { ...n.data, showPath: showPaths }, position: { x: n.position.x + shiftX, y: n.position.y } })),
      edges: laid.edges,
    };

    const trimmed = (searchPath || "").trim();
    if (trimmed.length > 0) {
      const normalized = trimmed.startsWith("$") ? trimmed : `$.${trimmed}`;
      base.nodes.forEach((n) => {
        n.data.matched = n.data.path === normalized;
      });
    } else {
      base.nodes.forEach((n) => (n.data.matched = false));
    }
    return base;
  }, [value, searchPath, showPaths]);
}


