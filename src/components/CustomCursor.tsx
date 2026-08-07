import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);

  // Motion values for smooth following
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Springs — ring is slower/softer, dot is faster/snappier (creates depth)
  const ringX = useSpring(mouseX, { damping: 28, stiffness: 140, mass: 0.6 });
  const ringY = useSpring(mouseY, { damping: 28, stiffness: 140, mass: 0.6 });
  const dotX = useSpring(mouseX, { damping: 40, stiffness: 380, mass: 0.2 });
  const dotY = useSpring(mouseY, { damping: 40, stiffness: 380, mass: 0.2 });

  // Velocity for tilt
  const velocityX = useMotionValue(0);
  const velocityY = useMotionValue(0);
  const prevMouse = useRef({ x: -100, y: -100, t: 0 });

  useEffect(() => {
    // Detect pointer device (hide on touch)
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsPointerDevice(isTouch);
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const now = performance.now();
      const dt = Math.max(1, now - prevMouse.current.t);
      const vx = ((e.clientX - prevMouse.current.x) / dt) * 16;
      const vy = ((e.clientY - prevMouse.current.y) / dt) * 16;
      velocityX.set(vx);
      velocityY.set(vy);
      prevMouse.current = { x: e.clientX, y: e.clientY, t: now };

      // Detect hovering over interactive elements
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="pointer"]'
      );
      setIsHovering(!!interactive);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, velocityX, velocityY]);

  // Don't render on touch devices
  if (isPointerDevice) return null;

  return (
    <>
      {/* Outer trailing ring — 3D with depth */}
      <motion.div
        ref={cursorRingRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="relative"
          animate={{
            scale: isHovering ? 1.6 : isClicking ? 0.75 : 1,
            opacity: isHovering ? 0.9 : 1,
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        >
          {/* The ring with glass effect */}
          <motion.div
            className="w-10 h-10 rounded-full border border-[#d4af37]/80"
            style={{
              boxShadow:
                '0 0 20px rgba(212, 175, 55, 0.25), inset 0 0 10px rgba(212, 175, 55, 0.1)',
              rotateX: velocityY.get() * 0.8,
              rotateY: -velocityX.get() * 0.8,
            }}
          />
          {/* Glow halo */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
              transform: 'scale(2)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Inner dot — smaller, snappier, 3D coffee-bean shape */}
      <motion.div
        ref={cursorDotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="relative"
          animate={{
            scale: isHovering ? 0 : isClicking ? 1.4 : 1,
          }}
          transition={{ type: 'spring', damping: 25, stiffness: 400 }}
        >
          {/* The dot — coffee bean / espresso drop */}
          <div
            className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#fdf6ec] via-[#d4af37] to-[#a67c52]"
            style={{
              boxShadow:
                '0 0 10px rgba(212, 175, 55, 0.8), 0 0 20px rgba(212, 175, 55, 0.4)',
            }}
          />
          {/* Center highlight */}
          <div className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-white/60 blur-[1px]" />
        </motion.div>
      </motion.div>

      {/* Hide default cursor via class on body */}
      <style>{`
        html, body, * { cursor: none !important; }
      `}</style>
    </>
  );
}
