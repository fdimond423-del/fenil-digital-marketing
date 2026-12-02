import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { usePointerTilt } from './StudioMotionElements';

export function TiltServiceCard({
  to,
  children,
  className = '',
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  usePointerTilt(ref, { maxRx: 9, maxRy: 10, lift: -4 });

  return (
    <Link
      ref={ref}
      to={to}
      className={`service-card js-flip-card ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="service-card__glow" />
      {children}
    </Link>
  );
}
