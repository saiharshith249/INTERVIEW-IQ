import React, { useEffect, useRef } from 'react';

export function AudioVisualizer({ isActive = false, isSpeaking = false, color = '#2563eb' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const numBars = 32;
      const barWidth = 3;
      const gap = (width - (numBars * barWidth)) / (numBars - 1);

      for (let i = 0; i < numBars; i++) {
        let barHeight = 4;
        if (isActive || isSpeaking) {
          const sinFactor = Math.sin(phase + (i * 0.25));
          const noise = Math.random() * 8;
          const multiplier = isSpeaking ? 16 : 10;
          barHeight = Math.max(4, Math.abs(sinFactor * multiplier) + noise);
        }

        const x = i * (barWidth + gap);
        const y = (height - barHeight) / 2;

        ctx.fillStyle = isActive || isSpeaking ? color : '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 2);
        ctx.fill();
      }

      phase += 0.12;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isActive, isSpeaking, color]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '32px' }}>
      <canvas
        ref={canvasRef}
        width={220}
        height={32}
        style={{ display: 'block' }}
      />
    </div>
  );
}
