"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScratchCardProps {
  onScratchComplete: () => void;
  revealText: string;
}

export default function ScratchCard({ onScratchComplete, revealText }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isScratched, setIsScratched] = useState(false);
  const isDrawing = useRef(false);
  const lastX = useRef(0);
  const lastY = useRef(0);

  // ResizeObserver to set canvas resolution correctly once visible in layout
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const initializeCanvas = (width: number, height: number) => {
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      canvas.width = width;
      canvas.height = height;

      // Draw the metallic gold overlay
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#e6a735");
      gradient.addColorStop(0.3, "#fbe995");
      gradient.addColorStop(0.5, "#c59b27");
      gradient.addColorStop(0.7, "#f5d061");
      gradient.addColorStop(1, "#a97517");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw pattern or noise on overlay
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      for (let i = 0; i < 400; i++) {
        const size = Math.random() * 2 + 1;
        const x = Math.random() * width;
        const y = Math.random() * height;
        ctx.fillRect(x, y, size, size);
      }

      // Add overlay guidance text
      ctx.fillStyle = "#4a3b32";
      ctx.font = "italic 600 13px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Scratch to Reveal Date ✨", width / 2, height / 2);
    };

    const parent = canvas.parentElement;
    if (!parent) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          initializeCanvas(width, height);
          resizeObserver.disconnect(); // Draw only once when layout size is resolved
        }
      }
    });

    resizeObserver.observe(parent);

    return () => {
      resizeObserver.disconnect();
    };
  }, [isScratched]);

  // Handle Touch Events manually with { passive: false } to prevent mobile scrolling while scratching
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isScratched) return;

    const getTouchCoords = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches[0].clientX;
      const clientY = e.touches[0].clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const handleTouchStart = (e: TouchEvent) => {
      isDrawing.current = true;
      const coords = getTouchCoords(e);
      lastX.current = coords.x;
      lastY.current = coords.y;
      if (e.cancelable) e.preventDefault();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDrawing.current) return;
      if (canvas.width === 0 || canvas.height === 0) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const coords = getTouchCoords(e);

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.lineWidth = 32;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.moveTo(lastX.current, lastY.current);
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();

      lastX.current = coords.x;
      lastY.current = coords.y;
      if (e.cancelable) e.preventDefault();
    };

    const handleTouchEnd = () => {
      if (!isDrawing.current) return;
      isDrawing.current = false;
      checkScratchPercentage();
    };

    canvas.addEventListener("touchstart", handleTouchStart, { passive: false });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
    canvas.addEventListener("touchend", handleTouchEnd);

    return () => {
      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isScratched]);

  const getCoordinates = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDrawing = (e: React.MouseEvent) => {
    if (isScratched) return;
    isDrawing.current = true;
    const coords = getCoordinates(e);
    lastX.current = coords.x;
    lastY.current = coords.y;
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing.current || isScratched) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (canvas.width === 0 || canvas.height === 0) return;

    const coords = getCoordinates(e);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.lineWidth = 32;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.moveTo(lastX.current, lastY.current);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();

    lastX.current = coords.x;
    lastY.current = coords.y;
  };

  const stopDrawing = () => {
    if (!isDrawing.current || isScratched) return;
    isDrawing.current = false;
    checkScratchPercentage();
  };

  const checkScratchPercentage = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (canvas.width === 0 || canvas.height === 0) return;

    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      let clearPixels = 0;

      for (let i = 3; i < data.length; i += 4) {
        if (data[i] === 0) {
          clearPixels++;
        }
      }

      const percentage = clearPixels / (data.length / 4);

      if (percentage > 0.35) {
        setIsScratched(true);
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        onScratchComplete();
      }
    } catch (error) {
      console.error("Failed to check scratch data", error);
    }
  };

  return (
    <div className="scratch-wrap">
      {!isScratched && (
        <canvas
          ref={canvasRef}
          id="scratch-canvas"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      )}
      <div className="scratch-bracket scratch-bracket-tl" />
      <div className="scratch-bracket scratch-bracket-tr" />
      <div className="scratch-bracket scratch-bracket-bl" />
      <div className="scratch-bracket scratch-bracket-br" />

      <div className="scratch-inner">
        {revealText.includes("|") ? (
          <>
            <span className="scratch-date-day">{revealText.split("|")[0]}</span>
            <span className="scratch-date-year">{revealText.split("|")[1]}</span>
          </>
        ) : (
          <p className="scratch-date-text">{revealText}</p>
        )}
      </div>
    </div>
  );
}
