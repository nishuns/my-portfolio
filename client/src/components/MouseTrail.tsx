import { useEffect, useState } from "react";

interface Trail {
  id: number;
  x: number;
  y: number;
}

export default function MouseTrail() {
  const [trail, setTrail] = useState<Trail[]>([]);

  useEffect(() => {
    let trailId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const newTrail: Trail = {
        id: trailId++,
        x: e.clientX,
        y: e.clientY,
      };

      setTrail((prev) => [...prev, newTrail].slice(-12)); // Keep last 12 trails
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (trail.length > 0) {
      const timer = setTimeout(() => {
        setTrail((prev) => prev.slice(1));
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [trail]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {trail.map((point, index) => {
        const progress = (index + 1) / trail.length;
        const size = 4 + progress * 8; // Size from 4px to 12px
        const opacity = progress * 0.8; // Opacity from 0 to 0.8
        
        // Gradient from blue to purple
        const hue = 220 + (progress * 60); // 220 (blue) to 280 (purple)
        
        return (
          <div
            key={point.id}
            className="absolute rounded-full"
            style={{
              left: point.x - size / 2,
              top: point.y - size / 2,
              width: `${size}px`,
              height: `${size}px`,
              opacity: opacity,
              background: `hsl(${hue}, 70%, 60%)`,
              boxShadow: `
                0 0 ${size * 1.5}px hsl(${hue}, 70%, 60%, 0.6),
                0 0 ${size * 0.8}px hsl(${hue}, 70%, 70%, 0.8),
                inset 0 0 ${size * 0.3}px hsl(${hue}, 70%, 80%, 0.5)
              `,
              transform: `scale(${progress})`,
              transition: 'all 0.1s ease-out',
            }}
          />
        );
      })}
    </div>
  );
}
