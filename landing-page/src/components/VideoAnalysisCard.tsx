"use client";

import { motion } from "framer-motion";

// Mock AI detection overlay data for video frames
const mockTimelineMarkers = [
  { time: "00:05", label: "Frame 142", conf: 0.92, type: "detection" },
  { time: "00:12", label: "Frame 356", conf: 0.88, type: "detection" },
  { time: "00:18", label: "Frame 512", conf: 0.95, type: "detection" },
  { time: "00:23", label: "Frame 689", conf: 0.79, type: "detection" },
  { time: "00:29", label: "Frame 824", conf: 0.91, type: "detection" },
  { time: "00:34", label: "Frame 953", conf: 0.86, type: "detection" },
];

// Mock analysis summary
const mockAnalysisSummary = {
  detectionCount: 6,
  maxConfidence: "95.2%",
  analysisTime: "8.4s",
  diagnosisConclusion: "右肺上叶可见大小约15×10mm亚实性结节，边缘不规则，呈分叶状，伴毛刺征。左肺下叶见片状磨玻璃影。AI检出6个可疑区域，最大置信度95.2%。建议：Lung-RADS 4B分类，推荐PET-CT进一步评估。",
};

export default function VideoAnalysisCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="space-y-5"
    >
      {/* Dual video comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Original video */}
        <div className="glass rounded-xl overflow-hidden gradient-border group">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-white/50 dark:bg-transparent">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-surface-800 flex items-center justify-center">
                <svg className="w-3 h-3 text-surface-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                </svg>
              </div>
              <span className="text-xs font-medium text-surface-700 dark:text-white/70">原始上传视频</span>
            </div>
            <span className="text-[10px] text-surface-500 dark:text-white/30 font-mono">源文件</span>
          </div>

          {/* Video player mock */}
          <div className="relative aspect-video bg-[#0a0f1a] overflow-hidden">
            {/* Simulated video frame - chest CT slice */}
            <svg className="w-full h-full" viewBox="0 0 400 225" fill="none">
              <rect width="400" height="225" fill="#0a0f1a" />
              {/* Lung cross-section */}
              <ellipse cx="160" cy="120" rx="80" ry="70" fill="#1a2332" opacity="0.6" />
              <ellipse cx="240" cy="120" rx="80" ry="70" fill="#1a2332" opacity="0.6" />
              <ellipse cx="160" cy="120" rx="65" ry="60" fill="#0f172a" opacity="0.4" />
              <ellipse cx="240" cy="120" rx="65" ry="60" fill="#0f172a" opacity="0.4" />
              {/* Spine */}
              <rect x="193" y="50" width="14" height="130" rx="4" fill="#1e3a5f" opacity="0.3" />
              {/* Rib lines */}
              {[75, 95, 115, 135, 155].map((y, i) => (
                <path
                  key={`rib-${i}`}
                  d={`M60 ${y} Q130 ${y - 10 + i * 5} 200 ${y}`}
                  stroke="rgba(77,166,255,0.06)"
                  strokeWidth="0.5"
                  fill="none"
                />
              ))}
              {[75, 95, 115, 135, 155].map((y, i) => (
                <path
                  key={`rib-r-${i}`}
                  d={`M340 ${y} Q270 ${y - 10 + i * 5} 200 ${y}`}
                  stroke="rgba(77,166,255,0.06)"
                  strokeWidth="0.5"
                  fill="none"
                />
              ))}
              {/* Scanning line - simulating video playback */}
              <motion.rect
                x="0" y="0" width="400" height="2"
                fill="rgba(77,166,255,0.15)"
                animate={{ y: [0, 223, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              {/* Play button overlay */}
              <g opacity="0.6">
                <circle cx="200" cy="112" r="24" fill="rgba(0,0,0,0.5)" />
                <polygon points="192,100 192,124 210,112" fill="rgba(255,255,255,0.7)" />
              </g>
              {/* Video timer */}
              <rect x="8" y="200" width="80" height="18" rx="3" fill="rgba(0,0,0,0.6)" />
              <text x="48" y="212" fill="rgba(255,255,255,0.7)" fontSize="8" fontFamily="monospace" textAnchor="middle">00:00 / 00:45</text>
              {/* Progress bar */}
              <rect x="0" y="222" width="400" height="3" fill="rgba(255,255,255,0.1)" />
              <motion.rect
                x="0" y="222" width="120" height="3"
                fill="rgba(77,166,255,0.5)"
                animate={{ width: [120, 400, 120] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
              {/* Corner label */}
              <text x="8" y="16" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">Original</text>
            </svg>

            {/* Video control bar overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3 h-3 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-[10px] text-white/50 font-mono">45s | 30fps</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-3 h-3 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                  </svg>
                  <span className="text-[10px] text-white/30">音量</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI analyzed video */}
        <div className="glass rounded-xl overflow-hidden gradient-border group">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-white/50 dark:bg-transparent">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-gradient-to-br from-primary-400/20 to-accent-400/20 flex items-center justify-center">
                <svg className="w-3 h-3 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <span className="text-xs font-medium text-surface-700 dark:text-white/70">AI 分析视频</span>
            </div>
            <motion.span
              className="text-[10px] text-emerald-500/70 font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center gap-1"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <span className="w-1 h-1 rounded-full bg-emerald-400" />
              AI PROCESSING
            </motion.span>
          </div>

          {/* Video player mock with detection overlay */}
          <div className="relative aspect-video bg-[#0a0f1a] overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 400 225" fill="none">
              <rect width="400" height="225" fill="#0a0f1a" />
              {/* Lung cross-section */}
              <ellipse cx="160" cy="120" rx="80" ry="70" fill="#1a2332" opacity="0.6" />
              <ellipse cx="240" cy="120" rx="80" ry="70" fill="#1a2332" opacity="0.6" />
              <ellipse cx="160" cy="120" rx="65" ry="60" fill="#0f172a" opacity="0.4" />
              <ellipse cx="240" cy="120" rx="65" ry="60" fill="#0f172a" opacity="0.4" />
              <rect x="193" y="50" width="14" height="130" rx="4" fill="#1e3a5f" opacity="0.3" />

              {/* === HEATMAP OVERLAY === */}
              {/* Hot region - main lesion */}
              <motion.ellipse
                cx="140" cy="100" rx="35" ry="28"
                fill="rgba(255,60,60,0.3)"
                style={{ animationDelay: "0.2s" }}
              />
              <motion.ellipse
                cx="140" cy="100" rx="25" ry="18"
                fill="rgba(255,120,40,0.25)"
                style={{ animationDelay: "0.4s" }}
              />
              <motion.ellipse
                cx="140" cy="100" rx="14" ry="10"
                fill="rgba(255,180,30,0.2)"
                style={{ animationDelay: "0.6s" }}
              />
              {/* Secondary hot region */}
              <motion.ellipse
                cx="230" cy="135" rx="22" ry="18"
                fill="rgba(255,60,60,0.2)"
                style={{ animationDelay: "0.5s" }}
              />
              <motion.ellipse
                cx="230" cy="135" rx="14" ry="10"
                fill="rgba(255,120,40,0.18)"
                style={{ animationDelay: "0.7s" }}
              />
              {/* Diffuse attention */}
              <circle cx="120" cy="80" r="6" fill="rgba(77,166,255,0.15)" />
              <circle cx="260" cy="90" r="8" fill="rgba(77,166,255,0.12)" />
              <circle cx="290" cy="140" r="5" fill="rgba(77,166,255,0.1)" />
              <circle cx="85" cy="160" r="4" fill="rgba(77,166,255,0.1)" />

              {/* === DETECTION BOUNDING BOXES === */}
              {/* Main lesion box */}
              <motion.rect
                x="105" y="72" width="70" height="56" rx="3"
                stroke="rgba(77,166,255,0.8)" strokeWidth="1.5"
                fill="rgba(77,166,255,0.04)"
                strokeDasharray="4 3"
                style={{ 
                  animationDelay: "0.3s",
                  animation: "detection-box 2.5s ease-in-out infinite"
                } as React.CSSProperties}
              />
              {/* Corner markers */}
              <line x1="105" y1="72" x2="113" y2="72" stroke="rgba(77,166,255,0.9)" strokeWidth="1.5" />
              <line x1="105" y1="72" x2="105" y2="80" stroke="rgba(77,166,255,0.9)" strokeWidth="1.5" />
              <line x1="175" y1="72" x2="167" y2="72" stroke="rgba(77,166,255,0.9)" strokeWidth="1.5" />
              <line x1="175" y1="72" x2="175" y2="80" stroke="rgba(77,166,255,0.9)" strokeWidth="1.5" />
              <line x1="105" y1="128" x2="113" y2="128" stroke="rgba(77,166,255,0.9)" strokeWidth="1.5" />
              <line x1="105" y1="128" x2="105" y2="120" stroke="rgba(77,166,255,0.9)" strokeWidth="1.5" />
              <line x1="175" y1="128" x2="167" y2="128" stroke="rgba(77,166,255,0.9)" strokeWidth="1.5" />
              <line x1="175" y1="128" x2="175" y2="120" stroke="rgba(77,166,255,0.9)" strokeWidth="1.5" />
              {/* Label */}
              <rect x="105" y="58" rx="3" width="56" height="14" fill="rgba(77,166,255,0.2)" />
              <text x="133" y="68" fill="#4da6ff" fontSize="7" fontFamily="monospace" fontWeight="600" textAnchor="middle">Lesion-1 95.2%</text>

              {/* Secondary detection box */}
              <motion.rect
                x="210" y="118" width="40" height="32" rx="3"
                stroke="rgba(126,247,231,0.7)" strokeWidth="1.5"
                fill="rgba(126,247,231,0.03)"
                strokeDasharray="4 3"
                style={{ 
                  animationDelay: "0.6s",
                  animation: "roi-glow 2.5s ease-in-out infinite"
                } as React.CSSProperties}
              />
              <rect x="210" y="104" rx="3" width="56" height="14" fill="rgba(126,247,231,0.15)" />
              <text x="238" y="114" fill="#7ef7e7" fontSize="7" fontFamily="monospace" fontWeight="600" textAnchor="middle">GGO-1 88.7%</text>

              {/* Third detection */}
              <motion.rect
                x="150" y="160" width="30" height="22" rx="3"
                stroke="rgba(123,140,255,0.6)" strokeWidth="1"
                fill="rgba(123,140,255,0.02)"
                strokeDasharray="3 2"
              />
              <text x="153" y="156" fill="#7b8cff" fontSize="6" fontFamily="monospace">ROI 79%</text>

              {/* === TRACKING KEYPOINTS === */}
              {[
                [140, 100], [120, 88], [158, 108], [230, 135],
                [250, 140], [105, 72], [175, 128], [130, 110],
              ].map(([x, y], i) => (
                <motion.circle
                  key={`kpt-${i}`}
                  cx={x} cy={y} r="2"
                  fill="rgba(77,166,255,0.6)"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}

              {/* === MEASUREMENT OVERLAY === */}
              <line x1="105" y1="140" x2="175" y2="140" stroke="rgba(126,247,231,0.5)" strokeWidth="0.8" strokeDasharray="2 2" />
              <circle cx="105" cy="140" r="2" fill="rgba(126,247,231,0.6)" />
              <circle cx="175" cy="140" r="2" fill="rgba(126,247,231,0.6)" />
              <text x="140" y="138" fill="rgba(126,247,231,0.5)" fontSize="6" fontFamily="monospace" textAnchor="middle">15.2mm</text>

              {/* Scanning line - simulating AI analysis */}
              <motion.rect
                x="0" y="0" width="400" height="2"
                fill="rgba(255,60,60,0.2)"
                animate={{ y: [0, 223, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              {/* Progress bar */}
              <rect x="0" y="222" width="400" height="3" fill="rgba(255,255,255,0.1)" />
              <motion.rect
                x="0" y="222" width="280" height="3"
                fill="rgba(255,60,60,0.5)"
                animate={{ width: [280, 400, 280] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
              {/* Corner label */}
              <text x="8" y="16" fill="rgba(255,60,60,0.5)" fontSize="7" fontFamily="monospace">AI Overlay</text>
            </svg>

            {/* AI control bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <svg className="w-3 h-3 text-emerald-400/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-[10px] text-white/50 font-mono">45s | AI Processed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline markers */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs font-semibold text-surface-700 dark:text-white/70">AI 检测时间轴</span>
        </div>
        <div className="relative">
          {/* Timeline bar */}
          <div className="h-1.5 rounded-full bg-surface-200 dark:bg-white/[0.06] mb-2 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary-500 via-accent-400 to-primary-500"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
          </div>
          {/* Timeline markers */}
          <div className="flex justify-between px-1">
            {mockTimelineMarkers.map((marker, i) => (
              <motion.div
                key={marker.time}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center gap-1"
              >
                <div className="w-2 h-2 rounded-full bg-primary-400/60 ring-2 ring-primary-400/20" />
                <span className="text-[10px] font-mono text-primary-400/60">{marker.time}</span>
                <motion.div
                  className="px-1.5 py-0.5 rounded bg-primary-500/10 border border-primary-400/20"
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="text-[8px] text-primary-300 font-mono">{marker.label}</span>
                </motion.div>
                <span className="text-[8px] text-surface-500 font-mono">{(marker.conf * 100).toFixed(0)}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Analysis Summary */}
      <div className="glass rounded-xl overflow-hidden gradient-border">
        <div className="px-4 py-3 border-b border-white/[0.06] bg-white/50 dark:bg-transparent">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-accent-400/20 to-primary-400/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-surface-900 dark:text-white">视频分析摘要</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4">
          <div className="p-3 rounded-lg bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.06]">
            <div className="flex items-center gap-1.5 mb-1.5">
              <svg className="w-3.5 h-3.5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75v16.5m11.25-8.25H3m14.25 0a6 6 0 01-12 0m12 0a6 6 0 00-12 0" />
              </svg>
              <span className="text-[10px] text-surface-500 dark:text-white/40 font-medium">检测目标数量</span>
            </div>
            <motion.span
              className="text-2xl font-bold text-primary-300 font-display"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            >
              {mockAnalysisSummary.detectionCount}
            </motion.span>
            <span className="text-[10px] text-surface-500 dark:text-white/30 ml-1">个病灶</span>
          </div>

          <div className="p-3 rounded-lg bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.06]">
            <div className="flex items-center gap-1.5 mb-1.5">
              <svg className="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
              <span className="text-[10px] text-surface-500 dark:text-white/40 font-medium">最大置信度</span>
            </div>
            <motion.span
              className="text-2xl font-bold text-amber-300 font-display"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
            >
              {mockAnalysisSummary.maxConfidence}
            </motion.span>
          </div>

          <div className="p-3 rounded-lg bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.06]">
            <div className="flex items-center gap-1.5 mb-1.5">
              <svg className="w-3.5 h-3.5 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[10px] text-surface-500 dark:text-white/40 font-medium">分析耗时</span>
            </div>
            <motion.span
              className="text-2xl font-bold text-accent-400 font-display"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.6 }}
            >
              {mockAnalysisSummary.analysisTime}
            </motion.span>
          </div>

          <div className="p-3 rounded-lg bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.06]">
            <div className="flex items-center gap-1.5 mb-1.5">
              <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.58 5.58L3 18l6.58-6.58M13.59 6.41l-6.58 6.58L3 12l11.42-11.42M20.17 12l-5.59 5.59L18 21l6-6-3.83-3.83z" />
              </svg>
              <span className="text-[10px] text-surface-500 dark:text-white/40 font-medium">AI 诊断结论</span>
            </div>
            <motion.span
              className="text-lg font-bold text-green-400 font-display block"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.8 }}
            >
              阳性
            </motion.span>
          </div>
        </div>

        {/* Diagnosis conclusion text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="px-4 pb-4"
        >
          <div className="p-3 rounded-lg bg-primary-500/5 border border-primary-400/10">
            <div className="flex items-start gap-2">
              <svg className="w-4 h-4 text-primary-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75v16.5m11.25-8.25H3m14.25 0a6 6 0 01-12 0m12 0a6 6 0 00-12 0" />
              </svg>
              <div>
                <p className="text-[11px] font-medium text-primary-300 mb-1">AI 诊断结论</p>
                <p className="text-[11px] text-surface-400 dark:text-white/50 leading-relaxed">
                  {mockAnalysisSummary.diagnosisConclusion}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}