import React, { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    class Star {
      x: number;
      y: number;
      size: number;
      opacity: number;
      speed: number;
      twinkleSpeed: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.2; // Slightly larger variance
        this.opacity = Math.random();
        this.speed = (Math.random() * 0.05) + 0.01; // Very slow drift
        this.twinkleSpeed = (Math.random() - 0.5) * 0.02;
        
        // Slight color variations for realism (white, faint blue, faint yellow)
        const colors = ['#ffffff', '#e0f2fe', '#fef3c7', '#dbeafe'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y -= this.speed;
        this.x -= this.speed * 0.2; // Slight diagonal drift
        
        if (this.y < 0) this.y = canvas.height;
        if (this.x < 0) this.x = canvas.width;
        
        this.opacity += this.twinkleSpeed;
        if (this.opacity > 1 || this.opacity < 0.1) {
          this.twinkleSpeed *= -1;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, this.opacity));
        ctx.fill();
        ctx.globalAlpha = 1; // Reset alpha
      }
    }

    class ShootingStar {
      x: number;
      y: number;
      length: number;
      speedX: number;
      speedY: number;
      opacity: number;
      active: boolean;
      delay: number;

      constructor() {
        this.active = false;
        this.delay = Math.random() * 200 + 100;
        this.x = 0;
        this.y = 0;
        this.length = 0;
        this.speedX = 0;
        this.speedY = 0;
        this.opacity = 0;
      }

      spawn() {
        this.x = Math.random() * canvas.width * 1.5;
        this.y = 0;
        this.length = Math.random() * 80 + 40;
        this.speedX = -(Math.random() * 5 + 5);
        this.speedY = Math.random() * 5 + 5;
        this.opacity = 1;
        this.active = true;
      }

      update() {
        if (!this.active) {
          this.delay--;
          if (this.delay <= 0) {
            this.spawn();
            this.delay = Math.random() * 300 + 100;
          }
          return;
        }

        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.015;

        if (this.opacity <= 0 || this.y > canvas.height || this.x < 0) {
          this.active = false;
        }
      }

      draw() {
        if (!this.active || !ctx) return;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.speedX * 2, this.y - this.speedY * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    const initStars = () => {
      stars = [];
      shootingStars = [new ShootingStar(), new ShootingStar()];
      // High count for a dense starry night
      const starCount = window.innerWidth < 768 ? 200 : 600;
      for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Deep space background gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#000000'); // Pitch black top
      gradient.addColorStop(0.6, '#02040a'); // Very dark blue middle
      gradient.addColorStop(1, '#050a15'); // Dark blue horizon
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      stars.forEach(star => {
        if (!prefersReducedMotion) {
          star.update();
        }
        star.draw();
      });

      if (!prefersReducedMotion) {
        shootingStars.forEach(star => {
          star.update();
          star.draw();
        });
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
