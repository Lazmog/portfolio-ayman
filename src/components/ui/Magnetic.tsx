import React, { useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  cursorVariant?: 'pointer' | 'project' | 'drag';
  cursorLabel?: string;
}

export const Magnetic: React.FC<MagneticProps> = ({
  children,
  strength = 0.28,
  className = '',
  cursorVariant = 'pointer',
  cursorLabel = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, setCursor, resetCursor } = useApp();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleEnter = () => {
    setCursor({ variant: cursorVariant, label: cursorLabel });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    resetCursor();
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        display: 'inline-flex',
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
};
