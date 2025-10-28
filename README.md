## JSON Tree Visualizer

An interactive web app to explore JSON as a tree. Paste JSON, visualize it as connected nodes, search by JSONPath, toggle dark/light, and export a cropped PNG of the canvas.

### Features
- JSON input with validation and formatting
- React Flow tree with colored node types (object/array/primitive)
- Parent–child connectors
- JSONPath search (with or without `$`) and auto-centering highlight
- Zoom controls (no minimap)
- Dark/Light mode switch
- Download PNG

### Run locally (step‑by‑step)
1) Prerequisite: install Node.js 18 or newer
2) Install dependencies
   - `npm install`
3) Start the dev server
   - `npm run dev`
4) Open the Local URL shown in the terminal

### Use the app (step‑by‑step)
1) Enter JSON
   - Paste or type JSON in the left textarea
   - Click “Visualize” to render the tree
2) Inspect the tree
   - Object nodes are blue, arrays green, primitives orange
   - Lines connect parents to children
3) Search by path
   - Type a JSONPath (with or without `$`) in the header search box
   - The matching node is highlighted and centered
   - Examples: `$.user.address.city`, `items[0].name`, `user.isActive`
4) Adjust view
   - Use the zoom controls (+/−) in the canvas
   - Toggle Dark/Light and Show/Hide Paths in the header
5) Export
   - Click “Download PNG”  to save a image of the diagram

### Tech
- React + Vite
- React Flow for graph rendering

### Notes
- Export is cropped to content; if nodes are off‑screen, click Visualize again to refit, then export.
"# JSON-Tree-Visualizer" 
