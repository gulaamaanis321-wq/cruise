"use client";

import { useEffect, useState } from "react";

export default function AnimatedGradient() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
      {/* Gradient orb - follows cursor */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full blur-[150px] transition-all duration-1000 ease-out"
        style={{
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.6) 0%, rgba(251, 191, 36, 0.35) 40%, transparent 70%)",
        }}
      />

      {/* Secondary orb - opposite position */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] transition-all duration-700 ease-out"
        style={{
          left: `${100 - mousePos.x}%`,
          top: `${100 - mousePos.y}%`,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(251, 191, 36, 0.5) 0%, rgba(249, 115, 22, 0.2) 40%, transparent 70%)",
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px]"
        style={{
          left: "10%",
          top: "20%",
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.35) 0%, transparent 70%)",
          animation: "float1 8s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px]"
        style={{
          right: "5%",
          bottom: "10%",
          background: "radial-gradient(circle, rgba(251, 191, 36, 0.4) 0%, transparent 70%)",
          animation: "float2 10s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-[300px] h-[300px] rounded-full blur-[80px]"
        style={{
          left: "60%",
          top: "60%",
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.3) 0%, transparent 70%)",
          animation: "float3 12s ease-in-out infinite",
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: "linear-gradient(90deg, #f97316, #fb923c, #fbbf24, #f97316, #fb923c)",
          backgroundSize: "200% 100%",
          animation: "gradientSlide 3s linear infinite",
        }}
      />

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-2 opacity-30"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(249, 115, 22, 0.3), transparent)",
        }}
      />

      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-40px, 30px) scale(1.05); }
          66% { transform: translate(30px, -25px) scale(1.1); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, 30px) scale(1.15); }
        }
        @keyframes gradientSlide {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}</style>
    </div>
  );
}
