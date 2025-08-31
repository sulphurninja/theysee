'use client';

import { useEffect, useState, useRef } from 'react';

interface CursorState {
  x: number;
  y: number;
  isHovering: boolean;
  isClicking: boolean;
  cursorType: 'default' | 'pointer' | 'text' | 'grab' | 'brush';
}

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>({
    x: 0,
    y: 0,
    isHovering: false,
    isClicking: false,
    cursorType: 'default'
  });

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorState(prev => ({
        ...prev,
        x: e.clientX,
        y: e.clientY
      }));

      // Update cursor positions with smooth animation
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 2}px, ${e.clientY - 2}px)`;
      }
      
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
      }
    };

    const handleMouseDown = () => {
      setCursorState(prev => ({ ...prev, isClicking: true }));
    };

    const handleMouseUp = () => {
      setCursorState(prev => ({ ...prev, isClicking: false }));
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.matches('a, button, [role="button"], input, textarea, select, [tabindex]');
      const cursorType = target.dataset.cursor as CursorState['cursorType'] || 'default';
      
      setCursorState(prev => ({
        ...prev,
        isHovering: isInteractive,
        cursorType: isInteractive ? 'pointer' : cursorType
      }));
    };

    const handleMouseLeave = () => {
      setCursorState(prev => ({
        ...prev,
        isHovering: false,
        cursorType: 'default'
      }));
    };

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    // Hide default cursor
    document.body.style.cursor = 'none';

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
      document.body.style.cursor = 'auto';
    };
  }, []);

  // Don't render on mobile devices
  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
      document.body.style.cursor = 'auto';
    }
  }, []);

  return (
    <>
      {/* Cursor Dot */}
      <div
        ref={dotRef}
        className={`cursor-dot fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-100 ease-out ${
          cursorState.isClicking ? 'scale-150' : 'scale-100'
        }`}
        style={{
          backgroundColor: cursorState.cursorType === 'brush' ? '#d4704a' : '#ffffff',
          mixBlendMode: cursorState.cursorType === 'brush' ? 'normal' : 'difference'
        }}
      />

      {/* Cursor Ring */}
      <div
        ref={ringRef}
        className={`cursor-ring fixed top-0 left-0 pointer-events-none z-[9998] transition-all duration-300 ease-out ${
          cursorState.isHovering ? 'scale-150 bg-orange-500/10' : 'scale-100'
        } ${cursorState.isClicking ? 'scale-75' : ''}`}
        style={{
          borderColor: cursorState.isHovering ? '#d4704a' : 'rgba(255, 255, 255, 0.3)',
          width: cursorState.cursorType === 'brush' ? '60px' : '40px',
          height: cursorState.cursorType === 'brush' ? '60px' : '40px',
        }}
      />

      {/* Brush Preview (when in brush mode) */}
      {cursorState.cursorType === 'brush' && (
        <div
          className="fixed pointer-events-none z-[9997] w-2 h-2 bg-orange-500 rounded-full opacity-60 transition-all duration-200"
          style={{
            transform: `translate(${cursorState.x - 4}px, ${cursorState.y - 4}px)`,
            boxShadow: '0 0 20px rgba(212, 112, 74, 0.5)'
          }}
        />
      )}
    </>
  );
}