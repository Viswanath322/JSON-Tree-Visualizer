import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

function Root() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    document.documentElement.className = theme === "light" ? "light" : "";
  }, [theme]);
  return <App theme={theme} setTheme={setTheme} />;
}

const container = document.getElementById("root");
createRoot(container).render(<Root />);


