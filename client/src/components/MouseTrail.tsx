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

      setTrail((prev) => [...prev, newTrail].slice(-15)); // Keep last 15 trails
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
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [trail]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="absolute w-3 h-3 rounded-full bg-primary/40 animate-ping"
          style={{
            left: point.x - 6,
            top: point.y - 6,
            opacity: (index + 1) / trail.length,
            transform: `scale(${(index + 1) / trail.length})`,
            animation: `ping 0.5s cubic-bezier(0, 0, 0.2, 1) ${index * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
}
