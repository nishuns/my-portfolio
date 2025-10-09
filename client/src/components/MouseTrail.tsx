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

      setTrail((prev) => [...prev, newTrail].slice(-12));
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
        const baseSize = 6 + progress * 10; // Size from 6px to 16px
        const opacity = progress * 0.9;
        
        // Bright white/blue glow effect
        const isRecent = index >= trail.length - 3;
        
        return (
          <div
            key={point.id}
            className="absolute"
            style={{
              left: point.x - baseSize / 2,
              top: point.y - baseSize / 2,
              width: `${baseSize}px`,
              height: `${baseSize}px`,
            }}
          >
            {/* Outer glow */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: isRecent 
                  ? 'radial-gradient(circle, rgba(200, 220, 255, 0.8) 0%, rgba(150, 180, 255, 0.4) 40%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(180, 200, 240, 0.6) 0%, rgba(130, 160, 220, 0.3) 40%, transparent 70%)',
                transform: `scale(${isRecent ? 2.5 : 2})`,
                opacity: opacity * 0.7,
                filter: 'blur(8px)',
              }}
            />
            
            {/* Core dot */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: isRecent
                  ? 'radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(220, 235, 255, 0.9) 50%, rgba(180, 200, 240, 0.6) 100%)'
                  : 'radial-gradient(circle, rgba(240, 245, 255, 0.9) 0%, rgba(200, 215, 240, 0.7) 50%, rgba(160, 180, 220, 0.4) 100%)',
                opacity: opacity,
                boxShadow: isRecent
                  ? `0 0 ${baseSize * 3}px rgba(200, 220, 255, 0.8), 0 0 ${baseSize * 1.5}px rgba(255, 255, 255, 0.6)`
                  : `0 0 ${baseSize * 2}px rgba(180, 200, 240, 0.6), 0 0 ${baseSize}px rgba(220, 230, 250, 0.4)`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
