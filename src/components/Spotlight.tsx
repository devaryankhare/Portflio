'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from '@/components/ThemeProvider';

export default function Spotlight() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const gradient =
    theme === 'dark'
      ? `radial-gradient(500px at ${coords.x}px ${coords.y}px, rgba(59, 130, 246, 0.08), rgba(139, 92, 246, 0.05), transparent 80%)`
      : `radial-gradient(500px at ${coords.x}px ${coords.y}px, rgba(59, 130, 246, 0.09), rgba(139, 92, 246, 0.06), transparent 80%)`;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 ${
        theme === 'dark' ? 'mix-blend-screen' : 'mix-blend-multiply'
      }`}
      style={{
        background: gradient,
      }}
    />
  );
}
