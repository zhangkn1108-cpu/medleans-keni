"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
      </svg>
    ),
    title: "多模态影像分析",
    subtitle: "Multi-modal Agent Analysis",
    description:
      "支持 CT、MRI、X-ray、Microscopy 等多种模态输入，AI Agent 自动路由到对应分析模型进行预处理与联合推理。",
    gradient: "from-primary-400 to-primary-500",
    tags: ["CT", "MRI", "X-ray", "Microscopy"],
    // Agent workflow steps
    workflow: [
      "多模态数据输入 →",
      "AI Preprocessing →",
      "Multimodal Agent Analysis",
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
    title: "智能病灶检测",
    subtitle: "Small Lesion Detection",
    description:
      "AI Agent 自动执行小目标病灶检测、ROI 精准定位、多尺度异常识别，高精度锁定每一处可疑区域。",
    gradient: "from-accent-400 to-accent-500",
    tags: ["ROI定位", "多尺度检测", "小目标识别"],
    workflow: [
      "ROI Proposal →",
      "Multi-scale Detection →",
      "Agent Confirmation",
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
    title: "热力图可视化",
    subtitle: "Explainable AI Attribution",
    description:
      "集成 GradCAM、IG、SAM 几何引导等多种可解释 AI 方法，生成病灶级热力图，让 AI 决策清晰可追溯。",
    gradient: "from-purple-400 to-pink-500",
    tags: ["GradCAM", "IG", "SAM Guidance"],
    workflow: [
      "Detection →",
      "Attribution →",
      "Heatmap Visualization",
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    title: "AI 辅助诊断报告",
    subtitle: "Detection → Reasoning → Report",
    description:
      "AI Agent 自动生成结构化诊断报告，包含 Detection → Attribution → Reasoning → Structured Report 完整推理链。",
    gradient: "from-cyan-400 to-blue-500",
    tags: ["推理链", "结构化报告", "决策可解释"],
    workflow: [
      "Detection →",
      "Attribution →",
      "Reasoning → Structured Report",
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
      </svg>
    ),
    title: "自主进化 Agent 系统",
    subtitle: "Self-evolving AI Agent",
    description:
      "Human-in-the-loop：医生反馈 → Agent 学习 → 模型持续迭代 → 自主工具调用，诊断能力持续进化。",
    gradient: "from-emerald-400 to-teal-500",
    tags: ["Human-in-loop", "自我进化", "工具调用"],
    workflow: [
      "Doctor Feedback →",
      "Agent Learning →",
      "Model Iteration",
    ],
  },
];

function FeatureCard({
  icon,
  title,
  subtitle,
  description,
  gradient,
  tags,
  workflow,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  tags: string[];
  workflow: string[];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative p-6 lg:p-8 rounded-2xl glass hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition-all duration-500 cursor-default overflow-hidden"
    >
      {/* Top gradient accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-400/0 via-accent-400/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Icon + Subtitle row */}
      <div className="relative z-10 flex items-start justify-between">
        <div
          className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} bg-opacity-20 text-white shadow-lg`}
        >
          {icon}
        </div>
        {/* Workflow mini visualization (desktop) */}
        <div className="hidden lg:flex items-center gap-1 text-[9px] font-mono text-surface-400 dark:text-white/20">
          {workflow.map((step, i) => (
            <span key={i} className="flex items-center">
              <span className="px-1 py-0.5 rounded bg-white/40 dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.04]">
                {step}
              </span>
              {i < workflow.length - 1 && (
                <svg className="w-3 h-3 mx-0.5 text-primary-400/40" viewBox="0 0 12 12" fill="none">
                  <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-5">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-surface-900 dark:text-white group-hover:text-surface-900 dark:group-hover:text-white transition-colors">
            {title}
          </h3>
          {/* AI Agent badge */}
          <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-primary-400/10 text-primary-600/60 dark:text-primary-400/60 font-mono border border-primary-400/20">
            AGENT
          </span>
        </div>
        <p className="mt-1 text-[11px] font-mono text-surface-400 dark:text-white/20 tracking-wider">
          {subtitle}
        </p>
        <p className="mt-3 text-sm text-surface-500 dark:text-white/40 leading-relaxed group-hover:text-surface-700 dark:group-hover:text-white/60 transition-colors">
          {description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-full bg-primary-500/8 dark:bg-primary-500/10 text-primary-600/50 dark:text-primary-400/50 border border-primary-500/15 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* AI agent status bar (animated) */}
        <div className="mt-4 flex items-center gap-2 text-[10px] text-surface-400 dark:text-white/20">
          <motion.span
            className="relative flex h-1.5 w-1.5"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary-400" />
          </motion.span>
          <span className="font-mono tracking-wide">
            Agent {index === 4 ? "evolving" : "processing"}...
          </span>
          <span className="ml-auto font-mono opacity-50">
            {`${(index + 1) * 3}.${index + 1}s`}
          </span>
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-primary-400/20 to-accent-400/20 rounded-full blur-sm" />
      </div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-radial from-primary-500/5 via-primary-500/3 to-transparent blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-radial from-accent-400/5 via-accent-500/3 to-transparent blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium glass-strong text-primary-600 dark:text-primary-300 border-primary-300/30 dark:border-primary-400/20 mb-6">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
            多模态医疗智能体
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white">
            全方位 AI 医学影像
            <span className="text-gradient"> 多智能体分析</span>
          </h2>
          <p className="mt-4 text-lg text-surface-500 dark:text-white/40 max-w-2xl mx-auto">
            基于 Hermes 的多模态 Agent 架构，LLM 中央大脑调度，图像 + 文本联合推理，
            Human-in-the-loop 持续进化
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}