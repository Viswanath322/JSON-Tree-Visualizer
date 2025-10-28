import React, { useMemo, useRef, useState } from "react";
import { APP_TITLE, SAMPLE_JSON } from "./constants.js";
import JsonInput from "./components/JsonInput.jsx";
import TreeView from "./components/TreeView.jsx";

export default function App({ theme, setTheme }) {
  const treeRef = useRef(null);
  const [jsonText, setJsonText] = useState(JSON.stringify(SAMPLE_JSON, null, 2));
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [showPaths, setShowPaths] = useState(true);
  const parsed = useMemo(() => {
    try {
      setError(null);
      return JSON.parse(jsonText);
    } catch (e) {
      setError(e?.message || "Invalid JSON");
      return null;
    }
  }, [jsonText]);

  const onVisualize = () => setJsonText((t) => t);

  return (
    <div className="app">
      <div className="header">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <img src="/logo-tree.svg" alt="logo" width="22" height="22" />
          <strong>{APP_TITLE}</strong>
        </div>
        <div className="toolbar">
          <input
            className={`input ${theme === "light" ? "light" : ""}`}
            placeholder="Search JSONPath e.g. $.user.address.city"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ minWidth: 360 }}
          />
          <label className="toggle" title="Toggle theme">
            <input type="checkbox" checked={theme === "light"} onChange={(e) => setTheme(e.target.checked ? "light" : "dark")} />
            <span className="knob"></span>
          </label>
          <button className="btn" onClick={() => setShowPaths((v) => !v)}>{showPaths ? "Hide Paths" : "Show Paths"}</button>
        </div>
      </div>
      <div className="content">
        <div className="panel">
          <JsonInput value={jsonText} onChange={setJsonText} onVisualize={onVisualize} error={error} />
          <div style={{ marginTop: 8 }}>
            <button className="btn" onClick={() => treeRef.current?.downloadPng?.()}>Download PNG</button>
          </div>
        </div>
        <div>
          <TreeView json={parsed} search={search} showPaths={showPaths} ref={treeRef} />
        </div>
      </div>
    </div>
  );
}


