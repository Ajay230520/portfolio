import React, { useEffect, useRef } from 'react';

export const BackgroundCanvas = ({ theme }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = {
      x: width * 0.5,
      y: height * 0.4,
      targetX: width * 0.5,
      targetY: height * 0.4,
      radius: 180,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particle nodes simulating groundwater hydrostatic pressure points
    const particleCount = Math.min(Math.floor((width * height) / 18000), 75);
    const particles = [];

    const getThemeColor = () => {
      if (theme === 'cyber') return { r: 5, g: 213, b: 170 };
      if (theme === 'solar') return { r: 251, g: 191, b: 36 };
      return { r: 0, g: 242, b: 254 };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        baseRadius: Math.random() * 1.5 + 0.8,
        depthFactor: Math.random(),
      });
    }

    let time = 0;

    const render = () => {
      time += 0.015;

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const color = getThemeColor();

      // Draw subtle contour flow waves (representing multiscale wavelet decomposition)
      const waveCount = 3;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        const baseHeight = height * (0.35 + w * 0.22);
        ctx.moveTo(0, baseHeight);

        for (let x = 0; x <= width; x += 25) {
          const distToMouse = Math.abs(x - mouse.x);
          const mouseInfluence = Math.max(0, 1 - distToMouse / 350) * 35;
          const y =
            baseHeight +
            Math.sin(x * 0.003 + time + w) * (20 + w * 8) +
            Math.cos(x * 0.008 - time * 0.7) * 12 +
            (mouse.y > baseHeight - 200 && mouse.y < baseHeight + 200 ? mouseInfluence : 0);

          ctx.lineTo(x, y);
        }

        ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${0.035 + w * 0.015})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Draw particle network
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        // Wrap edges
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Interaction with mouse cursor
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let alpha = 0.2 + p.depthFactor * 0.3;
        let r = p.baseRadius;

        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 15;
          p.x -= (dx / dist) * force * 0.05;
          p.y -= (dy / dist) * force * 0.05;
          alpha += 0.4;
          r += 1.2;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
        ctx.fill();

        // Connect adjacent points
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);

          if (cdist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${
              (1 - cdist / 110) * 0.12
            })`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
};
