"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

interface Node {
  id: number;
  x: number;
  y: number;
}

const AnimatedBackground = () => {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [windowSize, setWindowSize] = useState({ width: 1000, height: 1000 });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const { scrollYProgress } = useScroll();

  const smoothPointerX = useSpring(pointerX, { stiffness: 80, damping: 18, mass: 0.45 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 80, damping: 18, mass: 0.45 });
  const networkY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  useEffect(() => {
    const updateWindowSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    updateWindowSize();
    window.addEventListener('resize', updateWindowSize);

    return () => window.removeEventListener('resize', updateWindowSize);
  }, []);

  useEffect(() => {
    const generateNodes = (): Node[] => {
      return Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * windowSize.width,
        y: Math.random() * windowSize.height,
      }));
    };

    setNodes(generateNodes());
  }, [windowSize]);

  const orbs = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) => ({
        id: index,
        size: 140 + index * 34,
        top: 10 + index * 12,
        left: index % 2 === 0 ? 8 + index * 10 : 52 - index * 4,
        duration: 12 + index * 2,
      })),
    []
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = event;
    const bounds = currentTarget.getBoundingClientRect();
    pointerX.set((clientX - bounds.left - bounds.width / 2) / 18);
    pointerY.set((clientY - bounds.top - bounds.height / 2) / 18);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const drawLine = (start: Node, end: Node) => {
    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    if (distance < 180) {
      return (
        <motion.line
          key={`${start.id}-${end.id}`}
          x1={start.x}
          y1={start.y}
          x2={end.x}
          y2={end.y}
          stroke="rgba(71, 85, 105, 0.12)"
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, repeat: Infinity, repeatType: "reverse" }}
        />
      );
    }
    return null;
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.84)_0%,rgba(244,241,234,0.95)_48%,rgba(239,235,227,1)_100%)]"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className="absolute inset-0 opacity-60"
        style={{ x: smoothPointerX, y: smoothPointerY }}
      >
        {orbs.map((orb, index) => (
          <motion.div
            key={orb.id}
            className="absolute rounded-full bg-stone-200/75 blur-3xl"
            style={{
              width: orb.size,
              height: orb.size,
              top: `${orb.top}%`,
              left: `${orb.left}%`,
            }}
            animate={{
              x: [0, index % 2 === 0 ? 30 : -26, 0],
              y: [0, index % 2 === 0 ? -24 : 18, 0],
              scale: [1, 1.08, 0.96, 1],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.6),_transparent_58%)]"
        style={{ y: glowY }}
      />
      <motion.svg width={windowSize.width} height={windowSize.height} className="absolute inset-0" style={{ y: networkY }}>
        {nodes.map((node, i) =>
          nodes.slice(i + 1).map((otherNode) => drawLine(node, otherNode))
        )}
        {nodes.map((node, index) => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={index % 3 === 0 ? 2.6 : 1.8}
            fill="rgba(71, 85, 105, 0.35)"
            initial={{ scale: 0 }}
            animate={{ scale: [0.7, 1.05, 0.8], opacity: [0.18, 0.4, 0.22] }}
            transition={{ duration: 2.8 + index * 0.08, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </motion.svg>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,_rgba(255,255,255,0.1),_rgba(239,235,227,0.7))]" />
    </div>
  );
};

export default AnimatedBackground;