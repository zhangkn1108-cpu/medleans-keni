"use client";

import { motion } from "framer-motion";

const scanLines = [
  { top: "12%", delay: 0 },
  { top: "28%", delay: 0.6 },
  { top: "44%", delay: 1.2 },
  { top: "60%", delay: 1.8 },
  { top: "76%", delay: 2.4 },
];

// Floating medical labels that appear around the image
const floatingLabels = [
  { label: "Microscopy", x: "-10%", y: "8%", color: "primary", delay: 0.2 },
  { label: "Histopathology", x: "-8%", y: "42%", color: "accent", delay: 0.6 },
  { label: "AI Analysis", x: "72%", y: "-6%", color: "primary", delay: 1.0 },
  { label: "GradCAM", x: "74%", y: "38%", color: "accent", delay: 1.4 },
  { label: "ROI", x: "70%", y: "80%", color: "primary", delay: 1.8 },
];

// AI detection boxes simulating lesion detection
const detectionBoxes = [
  { x: 75, y: 55, w: 55, h: 50, label: "Lesion 1", conf: "94.2%", delay: 0.3 },
  { x: 160, y: 80, w: 45, h: 42, label: "Lesion 2", conf: "87.6%", delay: 0.8 },
  { x: 220, y: 130, w: 60, h: 55, label: "ROI-A", conf: "96.1%", delay: 1.3 },
  { x: 290, y: 100, w: 35, h: 35, label: "Focus", conf: "79.3%", delay: 1.8 },
];

// Heatmap gradient points for GradCAM style overlay
const heatmapPoints = [
  { x: 100, y: 90, r: 50, opacity: 0.15 },
  { x: 130, y: 120, r: 45, opacity: 0.12 },
  { x: 85, y: 110, r: 40, opacity: 0.10 },
  { x: 175, y: 85, r: 55, opacity: 0.18 },
  { x: 200, y: 105, r: 60, opacity: 0.14 },
  { x: 240, y: 140, r: 50, opacity: 0.12 },
  { x: 270, y: 115, r: 40, opacity: 0.10 },
  { x: 310, y: 130, r: 35, opacity: 0.08 },
  { x: 150, y: 160, r: 45, opacity: 0.10 },
  { x: 195, y: 145, r: 35, opacity: 0.13 },
];

export default function ImageAnalysisCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
      className="relative w-full max-w-[540px] mx-auto"
    >
      {/* Background glow */}
      <div className="absolute -inset-8 bg-gradient-radial from-primary-400/20 via-accent-400/8 to-transparent blur-3xl rounded-3xl" />

      {/* Main card */}
      <div className="relative rounded-2xl overflow-hidden glass-glow gradient-border">
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-black/[0.06] dark:border-white/[0.06] bg-white/50 dark:bg-transparent">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <motion.span
                className="w-2.5 h-2.5 rounded-full bg-red-500/50"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            <span className="text-[11px] text-surface-400 dark:text-white/30 ml-2 font-mono">
              Medleans Vision — Multi-Modal
            </span>
          </div>
          <div className="flex items-center gap-2">
            <motion.span
              className="text-[10px] text-emerald-500/70 font-mono bg-emerald-500/10 px-2 py-0.5 rounded flex items-center gap-1"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <span className="w-1 h-1 rounded-full bg-emerald-400" />
              AGENT ACTIVE
            </motion.span>
          </div>
        </div>

        {/* Main image area - multi-modal medical imaging */}
        <div className="relative aspect-[4/3] bg-[#0a0f1a] dark:bg-surface-900 overflow-hidden">
          {/* CT/MRI base layer - axial slice style */}
          <div className="absolute inset-0 bg-gradient-to-br from-surface-900 via-surface-800 to-surface-900 dark:from-[#0d1520] dark:via-[#111927] dark:to-[#0a0f1a]" />

          {/* Brain/chest axial slice silhouette */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 400 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Skull outline / body cross-section */}
            <motion.ellipse
              cx="200"
              cy="140"
              rx="120"
              ry="100"
              fill="rgba(40,60,90,0.3)"
              stroke="rgba(77,166,255,0.08)"
              strokeWidth="1"
            />
            <ellipse
              cx="200"
              cy="140"
              rx="100"
              ry="85"
              fill="rgba(30,50,80,0.2)"
            />
            {/* Brain/tissue inner structure */}
            <ellipse
              cx="185"
              cy="130"
              rx="70"
              ry="60"
              fill="rgba(35,55,85,0.15)"
            />
            <ellipse
              cx="220"
              cy="145"
              rx="55"
              ry="45"
              fill="rgba(25,45,75,0.12)"
            />

            {/* Internal anatomical lines */}
            {[80, 120, 160, 200, 240, 280, 320].map((x, i) => (
              <path
                key={`ct-line-${i}`}
                d={`M${x} 50 Q${x + (i % 2 === 0 ? 15 : -15)} 70 ${x - 10} 100 T${x + 10} 150 T${x - 5} 200 T${x + 5} 250`}
                stroke="rgba(77,166,255,0.06)"
                strokeWidth="0.8"
                fill="none"
              />
            ))}

            {/* Cross-sectional rings */}
            <ellipse
              cx="200"
              cy="140"
              rx="130"
              ry="105"
              stroke="rgba(77,166,255,0.04)"
              strokeWidth="0.5"
              fill="none"
              strokeDasharray="4 8"
            />

            {/* ===== MICROSCOPY OVERLAY - cellular structures ===== */}
            {/* Large cell cluster */}
            <motion.circle
              cx="160"
              cy="120"
              r="38"
              fill="rgba(100,60,140,0.20)"
              className="animate-cell-pulse"
              style={{ animationDelay: "0s" }}
            />
            <motion.circle
              cx="150"
              cy="110"
              r="25"
              fill="rgba(120,70,160,0.15)"
              className="animate-cell-pulse"
              style={{ animationDelay: "0.3s" }}
            />
            <circle
              cx="145"
              cy="105"
              r="12"
              fill="rgba(140,80,180,0.12)"
            />
            <circle
              cx="158"
              cy="118"
              r="8"
              fill="rgba(160,100,200,0.10)"
            />

            {/* Second cell cluster */}
            <motion.circle
              cx="260"
              cy="170"
              r="30"
              fill="rgba(90,50,130,0.15)"
              className="animate-cell-pulse"
              style={{ animationDelay: "0.6s" }}
            />
            <circle
              cx="270"
              cy="165"
              r="18"
              fill="rgba(110,60,150,0.12)"
            />
            <circle
              cx="265"
              cy="170"
              r="8"
              fill="rgba(130,70,170,0.10)"
            />

            {/* Scattered nuclei */}
            {[
              [80, 70, 4], [95, 90, 3], [110, 60, 5], [290, 80, 4],
              [310, 100, 3], [70, 170, 4], [85, 190, 3], [330, 120, 4],
              [340, 160, 3], [350, 200, 4], [120, 200, 4], [140, 210, 3],
              [100, 140, 3], [300, 200, 4], [315, 220, 3], [230, 210, 4],
            ].map(([cx, cy, r], i) => (
              <motion.circle
                key={`nuclei-${i}`}
                cx={cx}
                cy={cy}
                r={r}
                fill="rgba(140,80,180,0.25)"
                className="animate-cell-pulse"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}

            {/* ===== HEATMAP OVERLAY (GradCAM style) ===== */}
            {heatmapPoints.map((pt, i) => (
              <motion.circle
                key={`heatmap-${i}`}
                cx={pt.x}
                cy={pt.y}
                r={pt.r}
                fill={`rgba(255,${100 + i * 30},50,${pt.opacity})`}
                className="animate-pulse-glow"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}

            {/* Heatmap smoothing / gradient blobs */}
            <motion.ellipse
              cx="160"
              cy="120"
              rx="55"
              ry="45"
              fill="url(#heatGrad1)"
              className="animate-pulse-glow"
              style={{ animationDelay: "0.1s" }}
              opacity="0.3"
            />
            <motion.ellipse
              cx="240"
              cy="145"
              rx="40"
              ry="35"
              fill="url(#heatGrad2)"
              className="animate-pulse-glow"
              style={{ animationDelay: "0.5s" }}
              opacity="0.2"
            />

            {/* Defs for heatmap gradients */}
            <defs>
              <radialGradient id="heatGrad1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,100,0,0.4)" />
                <stop offset="50%" stopColor="rgba(255,200,0,0.2)" />
                <stop offset="100%" stopColor="rgba(255,255,0,0)" />
              </radialGradient>
              <radialGradient id="heatGrad2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,80,0,0.35)" />
                <stop offset="50%" stopColor="rgba(255,180,0,0.15)" />
                <stop offset="100%" stopColor="rgba(255,255,0,0)" />
              </radialGradient>
            </defs>

            {/* ===== AI DETECTION BOXES ===== */}
            {detectionBoxes.map((box, i) => (
              <g key={`detect-${i}`}>
                <motion.rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  rx="3"
                  className="animate-detection-box"
                  stroke="rgba(77,166,255,0.7)"
                  strokeWidth="1.5"
                  fill="rgba(77,166,255,0.04)"
                  strokeDasharray="4 3"
                  style={{ animationDelay: `${box.delay}s` }}
                />
                {/* Corner markers */}
                <line x1={box.x} y1={box.y} x2={box.x + 8} y2={box.y} stroke="rgba(77,166,255,0.8)" strokeWidth="1.5" />
                <line x1={box.x} y1={box.y} x2={box.x} y2={box.y + 8} stroke="rgba(77,166,255,0.8)" strokeWidth="1.5" />
                <line x1={box.x + box.w} y1={box.y} x2={box.x + box.w - 8} y2={box.y} stroke="rgba(77,166,255,0.8)" strokeWidth="1.5" />
                <line x1={box.x + box.w} y1={box.y} x2={box.x + box.w} y2={box.y + 8} stroke="rgba(77,166,255,0.8)" strokeWidth="1.5" />
                <line x1={box.x} y1={box.y + box.h} x2={box.x + 8} y2={box.y + box.h} stroke="rgba(77,166,255,0.8)" strokeWidth="1.5" />
                <line x1={box.x} y1={box.y + box.h} x2={box.x} y2={box.y + box.h - 8} stroke="rgba(77,166,255,0.8)" strokeWidth="1.5" />
                <line x1={box.x + box.w} y1={box.y + box.h} x2={box.x + box.w - 8} y2={box.y + box.h} stroke="rgba(77,166,255,0.8)" strokeWidth="1.5" />
                <line x1={box.x + box.w} y1={box.y + box.h} x2={box.x + box.w} y2={box.y + box.h - 8} stroke="rgba(77,166,255,0.8)" strokeWidth="1.5" />
                {/* Label */}
                <text
                  x={box.x + 4}
                  y={box.y - 4}
                  fill="rgba(77,166,255,0.8)"
                  fontSize="7"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  {box.label}
                </text>
                <text
                  x={box.x + box.w - 4}
                  y={box.y + box.h + 10}
                  fill="rgba(126,247,231,0.6)"
                  fontSize="6"
                  fontFamily="monospace"
                  textAnchor="end"
                >
                  {box.conf}
                </text>
                {/* Crosshair at center */}
                <line x1={box.x + box.w / 2 - 6} y1={box.y + box.h / 2} x2={box.x + box.w / 2 + 6} y2={box.y + box.h / 2} stroke="rgba(77,166,255,0.3)" strokeWidth="0.5" />
                <line x1={box.x + box.w / 2} y1={box.y + box.h / 2 - 6} x2={box.x + box.w / 2} y2={box.y + box.h / 2 + 6} stroke="rgba(77,166,255,0.3)" strokeWidth="0.5" />
              </g>
            ))}

            {/* ROI glowing region */}
            <motion.ellipse
              cx="130"
              cy="105"
              rx="30"
              ry="25"
              className="animate-roi-glow"
              stroke="rgba(126,247,231,0.4)"
              strokeWidth="1"
              fill="rgba(126,247,231,0.03)"
              strokeDasharray="3 4"
              style={{ animationDelay: "0.5s" }}
            />

            {/* Measurement line */}
            <line x1="195" y1="165" x2="260" y2="185" stroke="rgba(126,247,231,0.5)" strokeWidth="0.8" strokeDasharray="2 2" />
            <circle cx="195" cy="165" r="2" fill="rgba(126,247,231,0.6)" />
            <circle cx="260" cy="185" r="2" fill="rgba(126,247,231,0.6)" />
            <text x="215" y="172" fill="rgba(126,247,231,0.5)" fontSize="6" fontFamily="monospace">
              18.4mm
            </text>

            {/* AI keypoint landmarks */}
            {[
              [160, 120], [140, 110], [175, 135], [260, 170],
              [240, 148], [100, 95], [290, 80], [310, 100],
            ].map(([x, y], i) => (
              <motion.circle
                key={`landmark-${i}`}
                cx={x}
                cy={y}
                r="2.5"
                fill="rgba(77,166,255,0.7)"
                className="animate-pulse-glow"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </svg>

          {/* Scanning lines overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {scanLines.map((line, i) => (
              <div
                key={i}
                className="absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-primary-400/25 to-transparent"
                style={{
                  top: line.top,
                  animation: `scan-line 4s linear ${line.delay}s infinite`,
                }}
              />
            ))}
          </div>

          {/* Corner info overlays */}
          <span className="absolute top-3 left-3 text-[10px] text-surface-500 dark:text-white/20 font-mono bg-white/60 dark:bg-black/40 px-1.5 py-0.5 rounded">
            CT + Microscopy
          </span>
          <span className="absolute top-3 right-3 text-[10px] text-primary-600/50 dark:text-primary-400/40 font-mono bg-white/60 dark:bg-black/40 px-1.5 py-0.5 rounded">
            GradCAM: 94.7%
          </span>
          <span className="absolute bottom-3 left-3 text-[10px] text-surface-500 dark:text-white/20 font-mono bg-white/60 dark:bg-black/40 px-1.5 py-0.5 rounded">
            512 × 512 | 0.5mm
          </span>
          <span className="absolute bottom-3 right-3 text-[10px] text-accent-600/50 dark:text-accent-400/40 font-mono bg-white/60 dark:bg-black/40 px-1.5 py-0.5 rounded flex items-center gap-1">
            <motion.span
              className="w-1 h-1 rounded-full bg-accent-400"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1 }}
            />
            AGENT REASONING
          </span>

          {/* Center crosshair */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-14 h-14">
              <motion.div
                className="absolute inset-0 border border-primary-400/20 rounded-full"
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              />
              <div className="absolute top-1/2 left-1/2 -translate-y-1/2 w-10 h-[0.5px] bg-primary-400/20" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 h-10 w-[0.5px] bg-primary-400/20" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full border border-primary-400/30" />
            </div>
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="px-4 py-3 border-t border-black/[0.06] dark:border-white/[0.06] bg-white/50 dark:bg-transparent">
          <div className="flex items-center justify-between">
            <div className="flex gap-2 flex-wrap">
              {["CT", "MRI", "Microscopy", "Pathology"].map((tag) => (
                <motion.span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-600/60 dark:text-primary-400/60 border border-primary-500/20 font-mono"
                  whileHover={{ scale: 1.05 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <motion.span
                className="relative flex h-1.5 w-1.5"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
              </motion.span>
              <span className="text-[10px] text-green-600/60 dark:text-green-400/60 font-mono">
                4 Findings Detected
              </span>
            </div>
          </div>

          {/* Progress bar - AI analysis progress */}
          <div className="mt-2 h-1 rounded-full bg-black/[0.06] dark:bg-white/[0.04] overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, delay: 0.5, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-400"
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[9px] text-surface-400 dark:text-white/20 font-mono flex items-center gap-1">
              <svg className="w-2.5 h-2.5" viewBox="0 0 10 10" fill="none">
                <path d="M5 1V5L8 8" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
              </svg>
              Multi-modal Agent Analysis
            </span>
            <span className="text-[9px] text-primary-500/40 dark:text-primary-400/40 font-mono">
              12.4s
            </span>
          </div>
        </div>
      </div>

      {/* Floating medical labels around the card */}
      {floatingLabels.map((item, i) => (
        <motion.div
          key={item.label}
          className={`absolute hidden lg:block ${
            item.color === "primary"
              ? "text-primary-500 dark:text-primary-300"
              : "text-accent-600 dark:text-accent-400"
          }`}
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 + item.delay, duration: 0.5 }}
        >
          <motion.div
            className={`px-3 py-1.5 rounded-full backdrop-blur-xl border ${
              item.color === "primary"
                ? "bg-primary-500/10 border-primary-400/20 dark:bg-primary-400/10 dark:border-primary-400/20"
                : "bg-accent-400/10 border-accent-400/20 dark:bg-accent-400/10 dark:border-accent-400/20"
            }`}
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 3 + i * 0.5, delay: i * 0.3, ease: "easeInOut" }}
            whileHover={{ scale: 1.15, transition: { duration: 0.2 } }}
          >
            <span className={`text-[10px] font-mono font-semibold ${
              item.color === "primary" ? "text-primary-600 dark:text-primary-300" : "text-accent-700 dark:text-accent-400"
            }`}>
              {item.label}
            </span>
          </motion.div>
        </motion.div>
      ))}

      {/* Side badges */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute -top-3 -right-3 glass-strong px-3 py-1.5 rounded-full"
      >
        <span className="text-[11px] font-medium text-primary-600 dark:text-accent-400">
          IHC
        </span>
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 5, delay: 1, ease: "easeInOut" }}
        className="absolute -bottom-2 -left-2 glass-strong px-3 py-1.5 rounded-full"
      >
        <span className="text-[11px] font-medium text-primary-600 dark:text-primary-300">
          H&E
        </span>
      </motion.div>
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 3.5, delay: 0.5, ease: "easeInOut" }}
        className="absolute top-[45%] -right-5 glass-strong px-3 py-1.5 rounded-full"
      >
        <span className="text-[11px] font-medium text-accent-600 dark:text-accent-500">
          DICOM
        </span>
      </motion.div>
    </motion.div>
  );
}