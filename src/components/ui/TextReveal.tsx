import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';

interface SplitRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  mode?: 'words' | 'chars';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  trigger?: 'mount' | 'inView';
  active?: boolean;
  gradient?: boolean;
}

export const SplitReveal: React.FC<SplitRevealProps> = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.03,
  mode = 'words',
  as = 'span',
  trigger = 'inView',
  active = true,
  gradient = false,
}) => {
  const { reducedMotion } = useApp();
  const wrapperRef = useRef<HTMLElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 0.05 });
  const Tag = as as React.ElementType;

  const isVisible = trigger === 'mount' ? active : inView;

  if (reducedMotion) {
    return (
      <Tag className={`${className} ${gradient ? 'chrome-leaf' : ''}`.trim()}>
        {text}
      </Tag>
    );
  }

  const tokens = mode === 'chars' ? Array.from(text) : text.split(' ');

  return (
    <Tag ref={wrapperRef} className={className} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          aria-hidden="true"
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            paddingBottom: '0.08em',
            marginRight: mode === 'words' && idx < tokens.length - 1 ? '0.26em' : undefined,
          }}
        >
          <motion.span
            className={gradient ? 'chrome-leaf' : undefined}
            style={{ display: 'inline-block', willChange: 'transform, opacity' }}
            initial={{ y: '108%', opacity: 0.001 }}
            animate={isVisible ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0.001 }}
            transition={{
              duration: 0.72,
              delay: delay + idx * stagger,
              ease: MOTION_EASE.expoOut,
            }}
          >
            {token === ' ' ? '\u00A0' : token}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};
