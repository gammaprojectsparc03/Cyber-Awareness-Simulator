/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

interface Pulse {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  progress: number;
  speed: number;
  color: string;
}

export default function NetworkBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let points: Point[] = [];
    let pulses: Pulse[] = [];
    let animationFrameId: number;
    let width = container.clientWidth;
    let height = container.clientHeight;

    // Cyberpunk themed palette colors
    const colors = [
      'rgba(6, 182, 212, 0.5)',  // electric cyan
      'rgba(168, 85, 247, 0.5)', // violet purple
      'rgba(236, 72, 153, 0.5)', // neon magenta
      'rgba(59, 130, 246, 0.5)',  // electric blue
    ];

    // Responsive setup via ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
        canvas.width = width;
        canvas.height = height;
        initPoints();
      }
    });

    resizeObserver.observe(container);

    const initPoints = () => {
      const density = Math.min(50, Math.floor((width * height) / 25000));
      points = [];
      pulses = [];
      
      for (let i = 0; i < density; i++) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45, // slightly faster, flowing cyberpunk energy
          vy: (Math.random() - 0.5) * 0.45,
          radius: Math.random() * 2.5 + 1.5,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    // Initial sizing
    canvas.width = width;
    canvas.height = height;
    initPoints();

    // Mouse movement influence
    let mouse = { x: -1000, y: -1000, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render relationships & lines
      for (let i = 0; i < points.length; i++) {
        const p1 = points[i];

        // Move
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce boundaries safely
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw connections
        for (let j = i + 1; j < points.length; j++) {
          const p2 = points[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.2;
            
            // Draw subtle glowing line using dual-color gradient
            const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            grad.addColorStop(0, p1.color.replace('0.5', String(alpha)));
            grad.addColorStop(1, p2.color.replace('0.5', String(alpha)));
            
            ctx.lineWidth = 0.75;
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

            // Randomly spawn cyber energy signal pulses along connections
            if (Math.random() < 0.00075 && pulses.length < 15) {
              pulses.push({
                startX: p1.x,
                startY: p1.y,
                endX: p2.x,
                endY: p2.y,
                progress: 0,
                speed: 0.015 + Math.random() * 0.01,
                color: p1.color.replace('0.5', '0.85')
              });
            }
          }
        }

        // Mouse connection influence with glowing effects
        if (mouse.active) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const alpha = (1 - dist / 180) * 0.35;
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // Draw node center
        ctx.fillStyle = p1.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p1.color;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      // Update and draw flowing digital energy signals
      for (let k = pulses.length - 1; k >= 0; k--) {
        const pulse = pulses[k];
        pulse.progress += pulse.speed;

        if (pulse.progress >= 1) {
          pulses.splice(k, 1);
        } else {
          // Linear interpolation for current pulse coordinates
          const currX = pulse.startX + (pulse.endX - pulse.startX) * pulse.progress;
          const currY = pulse.startY + (pulse.endY - pulse.startY) * pulse.progress;

          ctx.fillStyle = pulse.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = pulse.color;
          ctx.beginPath();
          ctx.arc(currX, currY, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (canvas) canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none opacity-50">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
