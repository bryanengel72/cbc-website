'use client';

import { useEffect, useRef, ReactNode } from 'react';

type Variant = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale-up' | 'scale-in' | 'blur-in';

interface Props {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
}

const variants: Record<Variant, { hidden: string; visible: string }> = {
  'fade-up':    { hidden: 'opacity-0 translate-y-16',   visible: 'opacity-100 translate-y-0' },
  'fade-down':  { hidden: 'opacity-0 -translate-y-16',  visible: 'opacity-100 translate-y-0' },
  'fade-left':  { hidden: 'opacity-0 translate-x-16',   visible: 'opacity-100 translate-x-0' },
  'fade-right': { hidden: 'opacity-0 -translate-x-16',  visible: 'opacity-100 translate-x-0' },
  'scale-up':   { hidden: 'opacity-0 scale-90',         visible: 'opacity-100 scale-100' },
  'scale-in':   { hidden: 'opacity-0 scale-75',         visible: 'opacity-100 scale-100' },
  'blur-in':    { hidden: 'opacity-0 blur-md',          visible: 'opacity-100 blur-0' },
};

export default function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 700,
  className = '',
  threshold = 0.15,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`;
          el.classList.remove(...variants[variant].hidden.split(' '));
          el.classList.add(...variants[variant].visible.split(' '));
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [variant, delay, threshold]);

  const { hidden } = variants[variant];

  return (
    <div
      ref={ref}
      className={`${hidden} transition-all ease-out ${className}`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}
