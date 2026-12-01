import React from "react";

interface AtelierLogoProps {
  width?: number | string;
  height?: number | string;
  className?: string;
  showFrame?: boolean;
}

export default function AtelierLogo({ 
  width = 120, 
  height = 70, 
  className = "", 
  showFrame = false 
}: AtelierLogoProps) {
  const widthStyle = typeof width === "number" ? `${width}px` : width;
  const heightStyle = typeof height === "number" ? `${height}px` : height;

  return (
    <div 
      className={`inline-flex items-center justify-center relative select-none ${className}`}
      style={{
        width: widthStyle,
        height: heightStyle,
      }}
    >
      <img 
        src="/logo.png" 
        alt="Atelier Logo" 
        className="w-full h-full object-contain dark:invert-0 invert transition-all duration-300 drop-shadow-sm" 
        draggable={false}
      />
    </div>
  );
}
