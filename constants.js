export const NODE_COLORS = {
  object: { bg: "#2b6cb0", text: "#ffffff", border: "#2c5282" },
  array: { bg: "#2f855a", text: "#ffffff", border: "#276749" },
  primitive: { bg: "#c05621", text: "#ffffff", border: "#9c4221" },
  matched: { ring: "#d53f8c" },
};

export const SAMPLE_JSON = {
  user: {
    id: 123,
    name: "Alice",
    isActive: true,
    address: { city: "Wonderland", zip: "00001" },
  },
  items: [
    { name: "Tea", price: 3.5 },
    { name: "Cake", price: 5.0 },
  ],
  notes: null,
};

export const APP_TITLE = "JSON Tree Visualizer";


