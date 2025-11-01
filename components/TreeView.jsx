import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import ReactFlow, { Background, Controls, ControlButton, ReactFlowProvider, useReactFlow } from "reactflow";
import { useJsonTree } from "../hooks/useJsonTree.js";
import CustomNode from "./CustomNode.jsx";
import * as htmlToImage from "html-to-image";

const nodeTypes = { customNode: CustomNode };

function Inner({ json, search, showPaths }, ref) {
  const { fitView, setCenter } = useReactFlow();
  const { nodes, edges } = useJsonTree(json, search, showPaths);
  const flowRef = useRef(null);

  const matchedNode = useMemo(() => nodes.find((n) => n.data.matched), [nodes]);

  useEffect(() => {
    if (nodes.length > 0) fitView({ padding: 0.2, duration: 300 });
  }, [nodes, fitView]);

  useEffect(() => {
    if (matchedNode) setCenter(matchedNode.position.x, matchedNode.position.y, { zoom: 1.3, duration: 400 });
  }, [matchedNode, setCenter]);

  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!flowRef.current) return;
    const elem = flowRef.current;
    
    // Cross-browser fullscreen API
    const requestFullscreen = elem.requestFullscreen || elem.webkitRequestFullscreen || elem.mozRequestFullScreen || elem.msRequestFullscreen;
    const exitFullscreen = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
    const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
    
    if (!fullscreenElement) {
      if (requestFullscreen) {
        requestFullscreen.call(elem).catch((err) => {
          console.error('Fullscreen failed', err);
          alert('Fullscreen not available. Please check browser permissions.');
        });
      } else {
        alert('Fullscreen is not supported in this browser.');
      }
    } else {
      if (exitFullscreen) {
        exitFullscreen.call(document);
      }
    }
  };

  useEffect(() => {
    const handler = () => {
      const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
      setIsFullscreen(!!fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handler);
    document.addEventListener('webkitfullscreenchange', handler);
    document.addEventListener('mozfullscreenchange', handler);
    document.addEventListener('MSFullscreenChange', handler);
    return () => {
      document.removeEventListener('fullscreenchange', handler);
      document.removeEventListener('webkitfullscreenchange', handler);
      document.removeEventListener('mozfullscreenchange', handler);
      document.removeEventListener('MSFullscreenChange', handler);
    };
  }, []);

  const downloadPng = async () => {
    if (!flowRef.current) return;
    // Wait a frame to ensure edges are drawn after any fit/pan
    await new Promise((r) => requestAnimationFrame(r));
    const wrapper = flowRef.current.querySelector(".react-flow") || flowRef.current;
    // compute tight bounding box around nodes
    const xs = nodes.map((n) => n.position.x);
    const ys = nodes.map((n) => n.position.y);
    if (!xs.length || !ys.length) return;
    const minX = Math.min(...xs) - 60; // padding
    const minY = Math.min(...ys) - 40;
    const maxX = Math.max(...xs) + 200; // approx node width
    const maxY = Math.max(...ys) + 120; // approx node height
    const width = maxX - minX;
    const height = maxY - minY;

    // Add a class to hide overlays
    wrapper.classList.add('exporting');
    try {
      const pngUrl = await htmlToImage.toPng(wrapper, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: getComputedStyle(document.body).getPropertyValue('--bg') || '#0f172a',
        style: { transform: `translate(${-minX}px, ${-minY}px)` },
        width,
        height,
        canvasWidth: width * 2,
        canvasHeight: height * 2,
      });
      const link = document.createElement('a');
      link.download = 'json-tree.png';
      link.href = pngUrl;
      link.click();
    } catch (err) {
      console.error('PNG export failed', err);
      alert('PNG export failed. Try Fit View and try again.');
    } finally {
      wrapper.classList.remove('exporting');
    }
  };

  useImperativeHandle(ref, () => ({ downloadPng }), []);

  return (
    <div className="flow" ref={flowRef}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        zoomOnScroll={false}
        zoomOnPinch={false}
        panOnScroll={false}
        panOnDrag={false}
      >
        <Background />
        <Controls showInteractive={false} showFitView={true} showZoom={true}>
          <ControlButton onClick={toggleFullscreen} title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              {isFullscreen ? (
                <path d="M5.5 2.5h-3v3h-1v-4h4v1zM10.5 2.5v-1h4v4h-1v-3h-3zM2.5 10.5h1v3h3v1h-4v-4zM13.5 10.5v3h-3v1h4v-4h-1z"/>
              ) : (
                <path d="M2.5 2.5h3v-1h-4v4h1v-3zM10.5 2.5v-1h4v4h-1v-3h-3zM2.5 10.5v3h-3v-4h1v3h2zM13.5 10.5v3h-3v1h4v-4h-1z"/>
              )}
            </svg>
          </ControlButton>
        </Controls>
      </ReactFlow>
      <div style={{ position: "absolute", top: 10, right: 10, fontSize: 12 }}>
        {search?.trim() ? (matchedNode ? "Match found" : "No match found") : ""}
      </div>
    </div>
  );
}

const TreeInner = forwardRef(Inner);

const TreeView = forwardRef(function TreeView({ json, search, showPaths }, ref) {
  return (
    <ReactFlowProvider>
      <TreeInner json={json} search={search} showPaths={showPaths} ref={ref} />
    </ReactFlowProvider>
  );
});

export default TreeView;


