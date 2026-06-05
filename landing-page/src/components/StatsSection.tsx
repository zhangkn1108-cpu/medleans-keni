"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "99.7%", label: "诊断准确率", suffix: "" },
  { value: "500K+", label: "已完成分析", suffix: "" },
  { value: "1.2s", label: "平均响应时间", suffix: "" },
  { value: "50+", label: "支持影像类型", suffix: "" },
];

function StatItem({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center p-6"
    >
      <div className="relative">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-4xl sm:text-5xl font-bold text-gradient-blue block"
        >
          {value}
        </motion.span>
        <div className="mt-2 h-[2px] w-12 mx-auto bg-gradient-to-r from-primary-400/0 via-primary-400/40 to-accent-400/0" />
        <p className="mt-3 text-sm text-surface-500 dark:text-white/40 font-medium tracking-wide">
          {label}
        </p>
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.03] dark:via-primary-500/[0.02] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-8 lg:p-12 gradient-border bg-white/60 dark:bg-transparent">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-primary-200/50 dark:divide-white/[0.06]">
            {stats.map((stat) => (
              <StatItem key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}