"use client";
import type { CSSProperties, ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
}

const GradientText = ({
  children,
  className = "",
  colors = ["#EAB308", "#CA8A04", "#FBBF24", "#EAB308"],
  animationSpeed = 8,
}: GradientTextProps) => {
  const gradientStyle: CSSProperties = {
    backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`,
    backgroundSize: "300% 100%",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: `gradient-text-flow ${animationSpeed}s ease infinite`,
  };

  return (
    <span className={`inline-block ${className}`} style={gradientStyle}>
      {children}
    </span>
  );
};

export default GradientText;
