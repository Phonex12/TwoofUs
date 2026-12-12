import React, { useEffect, useRef } from 'react';

export default function InteractiveDotGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spacing = 22;
    const repelRadius = 125;
    const maxPush = 26;
    const spring = 0.09;
    const damping = 0.78;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots = [];
    let rafId = 0;

    const mouse = { x: -9999, y: -9999, active: false };

    const buildGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width % spacing) * 0.5;
      const offsetY = (height % spacing) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;
          dots.push({
            bx,
            by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            isPink: (r + c) % 3 === 0,
          });
        }
      }
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onTouchMove = (e) => {
      if (e.touches?.[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.active = true;
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let proximity = 0;

        if (!reduced && mouse.active) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadius * repelRadius && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelRadius);
            proximity = force;
            const targetX = d.bx + (dx / dist) * force * maxPush;
            const targetY = d.by + (dy / dist) * force * maxPush;
            d.vx += (targetX - d.x) * 0.24;
            d.vy += (targetY - d.y) * 0.24;
          } else {
            d.vx += (d.bx - d.x) * spring;
            d.vy += (d.by - d.y) * spring;
          }
        } else {
          d.vx += (d.bx - d.x) * spring;
          d.vy += (d.by - d.y) * spring;
        }

        d.vx *= damping;
        d.vy *= damping;
        d.x += d.vx;
        d.y += d.vy;

        const r = 1.15 + proximity * 1.15;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);

        if (proximity > 0.08) {
          ctx.fillStyle = d.isPink
            ? `rgba(255, 46, 139, ${0.35 + proximity * 0.6})`
            : `rgba(216, 255, 0, ${0.28 + proximity * 0.55})`;
        } else {
          ctx.fillStyle = d.isPink
            ? 'rgba(255, 46, 139, 0.2)'
            : 'rgba(255, 255, 255, 0.14)';
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    buildGrid();
    window.addEventListener('resize', buildGrid);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onMouseLeave, { passive: true });

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
