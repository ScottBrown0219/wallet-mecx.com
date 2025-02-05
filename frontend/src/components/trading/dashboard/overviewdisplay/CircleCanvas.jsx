import React, { useRef, useEffect } from 'react';

function CircleChartCanvas({
  radius = 50,
  color = 'blue',
  strokeWidth = 2,
  centerX = 100,
  centerY = 100,
  percent = 100,
  text = "",
  textColor = 'black',
  textSize = 20,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear the canvas before redrawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set stroke styles
    ctx.strokeStyle = color;
    ctx.lineWidth = strokeWidth;

    // Calculate the end angle based on the percentage
    const endAngle = (percent / 100) * 2 * Math.PI;

    // Start drawing the arc
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, endAngle);
    ctx.stroke();

    // Draw the text in the center of the circle
    if (text) {
      ctx.fillStyle = textColor;
      ctx.font = `${textSize}px Arial`;  // set font
      ctx.textAlign = 'center';   // center alignment horizontally
      ctx.textBaseline = 'middle';  // center alignment vertically
      ctx.fillText(text, centerX, centerY);
    }
  }, [radius, color, strokeWidth, centerX, centerY, percent, text, textColor, textSize]);

  return <canvas ref={canvasRef} width="200" height="200" />;
}

export default CircleChartCanvas;