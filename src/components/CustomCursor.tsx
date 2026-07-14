import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CursorArrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.5 2.5L16.5 13.5H11.5L14.5 20.5L11.5 22L8.5 15L4.5 19V2.5Z" fill="white" stroke="black" strokeWidth="1.5" strokeLinejoin="round"/>
  </svg>
);

const CursorPointer = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2C10 2 11 1 12 1C13 1 14 2 14 2V10H14.5C14.5 10 15.5 9 16.5 9C17.5 9 18 10 18 10V11H18.5C18.5 11 19.5 10 20.5 10C21.5 10 22 11 22 11V16C22 19 19 22 16 22H12C9 22 6 19 6 16V8C6 8 5.5 7 6.5 7C7.5 7 8 8 8 8V11H9V3C9 3 9.5 2 10.5 2Z" fill="white" stroke="black" strokeWidth="1.5" strokeLinejoin="round"/>
  </svg>
);

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for a fluid, lagging cursor
  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      // Offset slightly to align the SVG's tip with the actual mouse coordinate
      cursorX.set(e.clientX - 2);
      cursorY.set(e.clientY - 2);
      if (!isVisible) setIsVisible(true);
      
      // Determine if the element under the cursor is clickable
      const target = e.target as HTMLElement;
      const clickable = target.closest('a, button, [role="button"], input, select, textarea');
      setIsPointer(!!clickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] drop-shadow-md"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        opacity: isVisible ? 1 : 0,
      }}
    >
      {isPointer ? <CursorPointer /> : <CursorArrow />}
    </motion.div>
  );
}
