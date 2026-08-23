"use client";
import type { CSSProperties, ReactNode } from "react";

interface ShinyTextProps {
  children: ReactNode;
  className?: string;
  shimmerWidth?: number;
  speed?: number;
  spread?: number;
}

const ShinyText = ({
  children,
  className = "",
  shimmerWidth = 100,
  speed = 3,
  spread = 3,
}: ShinyTextProps) => {
  const animationStyle: CSSProperties = {
    backgroundSize: `${shimmerWidth}px 100%`,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "-100% 0",
    backgroundImage: `linear-gradient(
      120deg,
      transparent 0%,
      transparent ${50 - spread}%,
      rgba(255,255,255,0.8) 50%,
      transparent ${50 + spread}%,
      transparent 100%
    )`,
    animation: `shiny-text-sweep ${speed}s ease-in-out infinite`,
  };

  return (
    <span className={`inline-block ${className}`} style={animationStyle}>
      {children}
    </span>
  );
};

export default ShinyText;
