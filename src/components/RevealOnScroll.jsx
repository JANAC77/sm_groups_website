import { useEffect, useRef, useState } from 'react';

/**
 * GPU-accelerated optical blur-to-sharp scroll reveal wrapper using IntersectionObserver.
 * Supports staggered delays and directional architectural entrances.
 */
export default function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  threshold = 0.12,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const hiddenTransform =
    direction === 'left'
      ? 'translate3d(-30px, 0, 0)'
      : direction === 'right'
        ? 'translate3d(30px, 0, 0)'
        : direction === 'scale'
          ? 'scale(0.95) translate3d(0, 18px, 0)'
          : 'translate3d(0, 28px, 0)';

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        filter: visible ? 'blur(0px)' : 'blur(5px)',
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        transition: `opacity 760ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 760ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, filter 640ms ease-out ${delay}ms`,
      }}
      className={`will-change-[opacity,transform,filter] ${className}`}
    >
      {children}
    </div>
  );
}
