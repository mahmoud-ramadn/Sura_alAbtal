"use client";
import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface StarBackgroundProps {
  starCount?: number;
  starColor?: string;
  speed?: number;
}

export default function StarBackground({
  starCount = 150,
  starColor = "rgba(234, 179, 8, 0.8)", // Golden yellow
  speed = 0.5,
}: StarBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    
    // Set canvas size
    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    // Star object
    class Star {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      opacity: number;
      opacityChange: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 2 + 0.5;
        this.vx = (Math.random() - 0.5) * speed;
        this.vy = (Math.random() - 0.5) * speed;
        this.opacity = Math.random();
        this.opacityChange = (Math.random() * 0.02 + 0.005) * (Math.random() < 0.5 ? 1 : -1);
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around edges
        if (this.x < 0) this.x = canvas!.width;
        if (this.x > canvas!.width) this.x = 0;
        if (this.y < 0) this.y = canvas!.height;
        if (this.y > canvas!.height) this.y = 0;

        // Twinkle effect
        this.opacity += this.opacityChange;
        if (this.opacity > 1) {
          this.opacity = 1;
          this.opacityChange *= -1;
        } else if (this.opacity < 0.1) {
          this.opacity = 0.1;
          this.opacityChange *= -1;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        // Extract color values to inject opacity
        const match = starColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/);
        if (match) {
          ctx.fillStyle = `rgba(${match[1]}, ${match[2]}, ${match[3]}, ${this.opacity})`;
        } else {
          ctx.fillStyle = starColor;
        }
        
        ctx.fill();
      }
    }

    const stars: Star[] = Array.from({ length: starCount }, () => new Star());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach((star) => {
        star.update();
        star.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", setSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [starCount, starColor, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ opacity: resolvedTheme === "dark" ? 0.6 : 0.3 }}
    />
  );
}
