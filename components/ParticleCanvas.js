"use client";
import { useEffect, useRef } from "react";

const CODE_SNIPPETS = [
  "const express = require('express');",
  "import React, { useState, useEffect } from 'react';",
  "const [data, setData] = useState(null);",
  "app.listen(3000, () => console.log('Ready'));",
  "const db = mongoose.connection;",
  "git commit -m 'feat: added project showcase'",
  "npm run dev",
  "const app = express();",
  "<div className='grid grid-cols-12 gap-8'>",
  "useEffect(() => { fetchData() }, []);",
  "res.status(200).json({ success: true });",
  "const PORT = process.env.PORT || 5000;",
  "app.use(express.json());",
  "export default function AboutSection() {",
  "const router = express.Router();",
  "db.connect(process.env.MONGO_URI);",
  "npm i tailwindcss postcss autoprefixer",
  "console.log('Server started successfully');",
  "const Next = require('next');",
  "<html> <head> <body>",
  "res.render('index', { title: 'Shruti K.' });",
  "const mongoose = require('mongoose');",
  "module.exports = { theme: { extend: {} } };",
  "git push origin main"
];

export default function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Mouse tracking variables
    let mouse = { x: canvas.width / 2, y: canvas.height / 2, targetX: canvas.width / 2, targetY: canvas.height / 2 };
    
    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Glow circle particles
    const PARTICLE_COUNT = 35; // slightly reduced for performance with code text
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 120 + 35,
      opacity: Math.random() * 0.08 + 0.015,
      dx: (Math.random() - 0.5) * 0.2,
      dy: -(Math.random() * 0.25 + 0.05),
      colorIdx: Math.floor(Math.random() * 3),
    }));

    const COLORS = ["183,53,44", "199,155,75", "244,234,220"]; // rust, honey, cream

    // Code snippets particles (moves with parallax)
    const CODE_COUNT = 24;
    const codeParticles = Array.from({ length: CODE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      text: CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)],
      size: Math.floor(Math.random() * 4) + 11, // 11px to 14px
      opacity: Math.random() * 0.12 + 0.04, // subtle backdrop visibility
      dx: (Math.random() - 0.5) * 0.15, // float speed x
      dy: -(Math.random() * 0.2 + 0.05), // float speed y
      parallaxFactor: Math.random() * 15 + 10, // parallax offset strength (lower is stronger)
    }));

    let animId;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth mouse tracking (easing)
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // 1. Draw glowing background circles
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;

        // Loop boundaries
        if (p.y + p.r < 0) { p.y = canvas.height + p.r; p.x = Math.random() * canvas.width; }
        if (p.x < -p.r) p.x = canvas.width + p.r;
        if (p.x > canvas.width + p.r) p.x = -p.r;

        // Mouse influence on glow circles (slight push)
        const mouseOffsetX = (mouse.x - canvas.width / 2) / 60;
        const mouseOffsetY = (mouse.y - canvas.height / 2) / 60;

        const g = ctx.createRadialGradient(p.x + mouseOffsetX, p.y + mouseOffsetY, 0, p.x + mouseOffsetX, p.y + mouseOffsetY, p.r);
        g.addColorStop(0, `rgba(${COLORS[p.colorIdx]},${p.opacity})`);
        g.addColorStop(1, `rgba(${COLORS[p.colorIdx]},0)`);
        ctx.beginPath();
        ctx.arc(p.x + mouseOffsetX, p.y + mouseOffsetY, p.r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      });

      // 2. Draw floating code text (with mouse cursor parallax)
      codeParticles.forEach((cp) => {
        cp.x += cp.dx;
        cp.y += cp.dy;

        // Loop boundaries
        if (cp.y < -50) { cp.y = canvas.height + 50; cp.x = Math.random() * canvas.width; }
        if (cp.x < -300) cp.x = canvas.width + 10;
        if (cp.x > canvas.width + 10) cp.x = -300;

        // Calculate cursor parallax offset (opposite direction to create depth)
        const parallaxX = (mouse.x - canvas.width / 2) / cp.parallaxFactor;
        const parallaxY = (mouse.y - canvas.height / 2) / cp.parallaxFactor;

        ctx.font = `500 ${cp.size}px 'Courier New', monospace`;
        ctx.fillStyle = `rgba(244, 234, 220, ${cp.opacity})`;
        ctx.fillText(cp.text, cp.x - parallaxX, cp.y - parallaxY);
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
}
