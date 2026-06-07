"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  fadeSpeed: number;
  color: string;
}

export default function ParticlesBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    const maxParticles = 35; // Lower count for better aesthetics and performance

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Heart-shaped color themes (Rose, Peach-Gold, Champagne-Gold)
    const getRandomLoveColor = () => {
      const themes = [
        `hsl(${Math.random() * 20 + 345}, 85%, ${Math.random() * 15 + 75}%)`, // Soft Romantic Rose/Pink
        `hsl(${Math.random() * 15 + 15}, 90%, ${Math.random() * 10 + 75}%)`,  // Warm Peach Gold
        `hsl(${Math.random() * 10 + 42}, 95%, ${Math.random() * 15 + 70}%)`   // Light Champagne Gold
      ];
      return themes[Math.floor(Math.random() * themes.length)];
    };

    const createParticle = (yOffset = 0): Particle => {
      const size = Math.random() * 8 + 6; // 6px to 14px hearts
      return {
        x: Math.random() * canvas.width,
        y: yOffset ? Math.random() * canvas.height : canvas.height + Math.random() * 30,
        size,
        speedX: (Math.random() - 0.5) * 0.25, // Gentle horizontal sway
        speedY: -(Math.random() * 0.4 + 0.2),  // Calm upward drift
        opacity: Math.random() * 0.4 + 0.2,   // 0.2 to 0.6 opacity
        fadeSpeed: Math.random() * 0.0012 + 0.0006,
        color: getRandomLoveColor(),
      };
    };

    // Initialize particles across screen
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(canvas.height));
    }

    // Performant vector heart drawing function
    const drawHeartPath = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      const topCurveHeight = size * 0.35;
      c.moveTo(x, y + topCurveHeight);
      // Left side curve to bottom point
      c.bezierCurveTo(
        x - size * 0.5, y - size * 0.2, 
        x - size, y + size * 0.2, 
        x, y + size
      );
      // Right side curve back to top center point
      c.bezierCurveTo(
        x + size, y + size * 0.2, 
        x + size * 0.5, y - size * 0.2, 
        x, y + topCurveHeight
      );
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        // 1. Draw outer soft glow/halo (larger size, low opacity)
        drawHeartPath(ctx, p.x, p.y, p.size * 1.6);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity * 0.25;
        ctx.fill();

        // 2. Draw inner solid heart
        drawHeartPath(ctx, p.x, p.y, p.size);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();

        // Update position and fade
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity -= p.fadeSpeed;

        // Reset if goes off top or fades out completely
        if (p.y < -30 || p.opacity <= 0) {
          particles[index] = createParticle();
        }
      });

      // Restore global alpha
      ctx.globalAlpha = 1.0;

      animationId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles-bg" />;
}
