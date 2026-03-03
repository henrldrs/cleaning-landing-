"use client";

import { cn } from "@/lib/utils";
import { createNoise3D } from "simplex-noise";
import React, { useEffect, useRef } from "react";

type Speed = "slow" | "fast";

type WavyBackgroundProps = {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  waveColors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: Speed;
  waveOpacity?: number;
} & React.HTMLAttributes<HTMLDivElement>;

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  waveColors = ["#A9D6E5", "#FFFFFF", "#E9ECEF", "#4A6FA5"],
  waveWidth = 40,
  backgroundFill = "#FFFFFF",
  blur = 8,
  speed = "slow",
  waveOpacity = 0.5,
  ...props
}: WavyBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const noise = createNoise3D();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let w = 0;
    let h = 0;
    let nt = 0;

    const getSpeed = () => (speed === "fast" ? 0.002 : 0.001);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w;
      canvas.height = h;
    };

    const drawWave = (lineIndex: number, color: string) => {
      context.beginPath();
      context.lineWidth = waveWidth;
      context.strokeStyle = color;
      for (let x = 0; x < w; x += 5) {
        const y = noise(x / 800, lineIndex * 0.3, nt) * 80 + h * 0.5;
        context.lineTo(x, y);
      }
      context.stroke();
      context.closePath();
    };

    const render = () => {
      nt += getSpeed();
      context.fillStyle = backgroundFill;
      context.globalAlpha = waveOpacity;
      context.filter = `blur(${blur}px)`;
      context.fillRect(0, 0, w, h);

      waveColors.forEach((color, index) => {
        drawWave(index + 1, color);
      });

      animationRef.current = window.requestAnimationFrame(render);
    };

    resize();
    render();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(animationRef.current);
      resizeObserver.disconnect();
    };
  }, [backgroundFill, blur, noise, speed, waveColors, waveOpacity, waveWidth]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden",
        containerClassName,
      )}
      {...props}
    >
      <canvas className="absolute inset-0 z-0" ref={canvasRef} />
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
};
