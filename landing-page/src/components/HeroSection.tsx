"use client";

import { motion } from "framer-motion";
import ImageAnalysisCard from "./ImageAnalysisCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const floatingLabels = [
  { label: "Microscopy", x: "-10%", y: "5%", delay: 1.8, color: "from-cyan-400/20 to-blue-500/20 border-cyan-400/30 text-cyan-600 dark:text-cyan-300" },
  { label: "Histopathology", x: "70%", y: "-8%", delay: 2.0, color: "from-purple-400/20 to-pink-500/20 border-purple-400/30 text-purple-600 dark:text-purple-300" },
  { label: "AI Analysis", x: "80%", y: "40%", delay: 2.2, color: "from-primary-400/20 to-accent-400/20 border-primary-400/30 text-primary-600 dark:text-primary-300" },
  { label: "GradCAM", x: "-5%", y: "55%", delay: 2.4, color: "from-amber-400/20 to-orange-500/20 border-amber-400/30 text-amber-600 dark:text-amber-300" },
  { label: "ROI", x: "75%", y: "80%", delay: 2.6, color: "from-emerald-400/20 to-teal-500/20 border-emerald-400/30 text-emerald-600 dark:text-emerald-300" },
];

function FloatingMedicalLabel({
  label,
  x,
  y,
  delay,
  color,
}: {
  label: string;
  x: string;
  y: string;
  delay: number;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: "easeOut" }}
      className="absolute hidden lg:block z-20"
      style={{ left: x, top: y }}
    >
      <div className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-semibold tracking-wider
        bg-gradient-to-br ${color} backdrop-blur-md border shadow-lg
      `}>
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
          </span>
          {label}
        </span>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-primary-50/30 to-white dark:from-surface-950 dark:via-surface-900 dark:to-surface-950">
      {/* Background gradient orbs - lighter for light mode */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-radial from-primary-500/8 dark:from-primary-500/10 via-primary-500/3 dark:via-primary-500/5 to-transparent blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-radial from-accent-400/8 dark:from-accent-400/10 via-accent-500/3 dark:via-accent-500/5 to-transparent blur-3xl" />
        <div className="absolute top-[30%] right-[20%] w-[40%] h-[40%] rounded-full bg-gradient-radial from-primary-400/5 dark:from-primary-400/8 to-transparent blur-3xl" />
        <div className="absolute inset-0 grid-lines opacity-10 dark:opacity-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-primary-400/20 dark:via-primary-400/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 lg:pt-40 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Left: Content */}
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium glass-strong text-primary-600 dark:text-primary-300 border-primary-300/30 dark:border-primary-400/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 dark:bg-primary-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500 dark:bg-primary-400" />
                </span>
                多模态医疗 AI Agent 平台
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
            >
              <span className="text-surface-900 dark:text-white">多模态医疗影像</span>
              <br />
              <span className="text-gradient">AI Agent 精准分析</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg lg:text-xl text-surface-500 dark:text-white/40 leading-relaxed max-w-lg"
            >
              基于 Hermes 的多模态 Agent 架构，LLM 中央大脑调度，支持 显微镜图片、CT、MRI、X 光、病理切片的智能识别与可解释诊断。
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.a
                href="#upload"
                className="relative group px-8 py-3.5 rounded-xl text-sm font-semibold text-white overflow-hidden"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-400 to-accent-400 animate-gradient-x" />
                <span className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 flex items-center gap-2">
                  开始诊断
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </span>
              </motion.a>

              <motion.a
                href="#features"
                className="group px-8 py-3.5 rounded-xl text-sm font-medium text-surface-500 dark:text-white/70 hover:text-surface-900 dark:hover:text-white glass dark:hover:bg-white/[0.08] hover:bg-white/80 transition-all"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="flex items-center gap-2">
                  了解更多
                  <svg
                    className="w-4 h-4 group-hover:translate-y-0.5 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </span>
              </motion.a>
            </motion.div>

          </div>

          {/* Right: Medical Image Card with floating labels */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative">
              {/* Floating medical labels */}
              {floatingLabels.map((fl) => (
                <FloatingMedicalLabel key={fl.label} {...fl} />
              ))}

              <ImageAnalysisCard />
            </div>

            {/* Floating stats */}
            <div className="absolute -left-8 top-[15%] hidden lg:block">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="glass px-4 py-3 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-green-400/20 to-green-500/20 border border-green-400/20 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-green-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-surface-500 dark:text-white/50">诊断准确率</p>
                    <p className="text-lg font-bold text-surface-900 dark:text-white">99.7%</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="absolute -right-4 bottom-[20%] hidden lg:block">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="glass px-4 py-3 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-primary-400/20 to-accent-400/20 border border-primary-400/20 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-primary-500 dark:text-primary-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-surface-500 dark:text-white/50">AI 响应时间</p>
                    <p className="text-lg font-bold text-surface-900 dark:text-white">{`< 1.2s`}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-surface-400 dark:text-white/20 tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-4 h-6 rounded-full border border-surface-300 dark:border-white/10 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-surface-400 dark:bg-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}