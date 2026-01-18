"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(end, duration = 2000, startCounting = false) {
  const [count, setCount] = useState(0);
  const hasCompleted = useRef(false);

  useEffect(() => {
    if (!startCounting || hasCompleted.current) return;

    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quart for smoother deceleration
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.round(easeOut * end);

      setCount(currentValue);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        // Ensure final value is exact
        setCount(end);
        hasCompleted.current = true;
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, startCounting]);

  return count;
}

function StatItem({ value, suffix, label, startCounting }) {
  const numericValue = parseInt(value.replace(/\D/g, ""), 10);
  const count = useCountUp(numericValue, 2500, startCounting);

  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-sm text-white/60">{label}</div>
    </div>
  );
}

const stats = [
  { value: "25", suffix: "+", label: "Years Experience" },
  { value: "50", suffix: "+", label: "Countries Served" },
  { value: "1000", suffix: "+", label: "Projects Completed" },
  { value: "98", suffix: "%", label: "Client Satisfaction" },
];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="mt-20 lg:mt-32"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
        {stats.map((stat, index) => (
          <StatItem
            key={index}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            startCounting={isInView}
          />
        ))}
      </div>
    </motion.div>
  );
}
