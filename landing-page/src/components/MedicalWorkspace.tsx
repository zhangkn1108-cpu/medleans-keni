"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VideoAnalysisCard from "./VideoAnalysisCard";

/* ───────── type definitions ───────── */
type InputMode = "image" | "text" | "multimodal" | "video" | "video_text";
type WorkflowStep =
  | "preprocessing"
  | "detection"
  | "explainability"
  | "reasoning"
  | "report";
type ResultTab = "detection" | "heatmap" | "reasoning-chain" | "report" | "video";

interface WorkflowState {
  step: WorkflowStep;
  status: "pending" | "running" | "done" | "error";
}

const WORKFLOW_LABELS: Record<WorkflowStep, string> = {
  preprocessing: "图像预处理",
  detection: "病灶检测",
  explainability: "可解释性分析",
  reasoning: "推理引擎",
  report: "结构化报告生成",
};

/* ───────── sample data ───────── */
const SAMPLE_HEATMAP = "/heatmap-sample.png";
const SAMPLE_DETECTIONS = [
  { label: "肺结节 (RUL)", confidence: 0.94, bbox: "120,85,64,58" },
  { label: "磨玻璃影 (LUL)", confidence: 0.87, bbox: "60,110,40,36" },
  { label: "胸膜增厚", confidence: 0.76, bbox: "180,40,52,24" },
];

const SAMPLE_REASONING_CHAIN = [
  { agent: "视觉编码器", action: "提取影像特征 → ViT 嵌入向量 (768-d)" },
  { agent: "病灶检测头", action: "锚框回归 + 分类 → 检出 3 个可疑区域" },
  { agent: "GradCAM 生成器", action: "计算梯度加权类激活图 → 叠加至原始影像" },
  { agent: "LLM 诊断引擎 (LangChain + MCP)", action: "调用 Medical MCP Server → 生成鉴别诊断列表" },
  { agent: "报告组装器", action: "结构化报告 → 符合 IHE 标准的 CDA 文档" },
];

const SAMPLE_REPORT_TEXT = `## 结构化诊断报告

**患者信息**：匿名 ID #MH-2026-05-31-0842  
**检查类型**：胸部 CT 平扫  
**临床指征**：咳嗽 2 周，低热，既往无肺癌病史

### 影像所见

1. **右肺上叶** 可见一大小约 12×8 mm 的亚实性结节，边缘不规则，呈分叶状
2. **左肺上叶** 可见片状磨玻璃密度影，范围约 25×18 mm
3. 右侧胸膜局部增厚，未见明显胸腔积液

### AI 辅助诊断结论

- 肺结节（RUL）：Lung-RADS 4B，建议进一步 PET-CT 评估
- 磨玻璃影（LUL）：可能为炎性病变，建议 3 个月后复查
- 胸膜增厚：良性改变可能性大

### 推荐处理

1. 建议行增强 CT 扫描进一步评估
2. 临床随访 3 个月
3. 如有吸烟史，建议戒烟干预`;

/* ──────── Thinking Process Collapsible Panel ──────── */
const ThinkingProcessPanel = ({
  workflow,
  analyzing,
}: {
  workflow: WorkflowState[];
  analyzing: boolean;
}) => {
  const [expanded, setExpanded] = useState(true);

  // Auto-expand when analysis starts
  useEffect(() => {
    if (analyzing) setExpanded(true);
  }, [analyzing]);

  const doneCount = workflow.filter((s) => s.status === "done").length;
  const totalCount = workflow.length;

  return (
    <div className="glass rounded-xl overflow-hidden border border-white/[0.06]">
      {/* Header - clickable to toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/30 dark:hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary-400/20 to-accent-400/20 flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75v16.5m11.25-8.25H3m14.25 0a6 6 0 01-12 0m12 0a6 6 0 00-12 0" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-surface-900 dark:text-white">
            智能体思考过程
          </span>
          {analyzing || doneCount > 0 ? (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-400 border border-primary-400/20">
              {doneCount}/{totalCount} 完成
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          {analyzing && (
            <span className="text-xs text-primary-400 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              分析中...
            </span>
          )}
          <svg
            className={`w-4 h-4 text-surface-400 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </button>

      {/* Collapsible body */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-1.5">
              {workflow.map((ws, idx) => {
                const isLast = idx === workflow.length - 1;
                return (
                  <div key={ws.step} className="relative flex items-start gap-3">
                    {/* connector line */}
                    {!isLast && (
                      <div className="absolute left-[13px] top-7 bottom-0 w-px bg-surface-200 dark:bg-white/[0.06]" />
                    )}

                    {/* status icon */}
                    <div
                      className={`relative z-10 flex-shrink-0 w-[26px] h-[26px] rounded-lg flex items-center justify-center text-[10px] transition-all ${
                        ws.status === "done"
                          ? "bg-green-500/20 text-green-400 border border-green-400/30"
                          : ws.status === "running"
                          ? "bg-primary-500/20 text-primary-300 border border-primary-400/30"
                          : ws.status === "error"
                          ? "bg-red-500/20 text-red-400 border border-red-400/30"
                          : "bg-surface-100 dark:bg-white/[0.04] text-surface-400 border border-surface-200 dark:border-white/[0.08]"
                      }`}
                    >
                      {ws.status === "running" ? (
                        <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                      ) : ws.status === "done" ? (
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      ) : ws.status === "error" ? (
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                        </svg>
                      ) : (
                        <span className="text-[9px]">{idx + 1}</span>
                      )}
                    </div>

                    {/* step label + status */}
                    <div className="flex-1 min-w-0 flex items-center justify-between py-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-medium ${
                            ws.status === "done"
                              ? "text-green-400"
                              : ws.status === "running"
                              ? "text-primary-300"
                              : ws.status === "error"
                              ? "text-red-400"
                              : "text-surface-400"
                          }`}
                        >
                          {WORKFLOW_LABELS[ws.step]}
                        </span>
                        {ws.status === "running" && (
                          <div className="w-16 h-1 rounded-full bg-surface-200 dark:bg-white/[0.06] overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-400"
                              initial={{ width: "0%" }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 1.4, ease: "easeInOut" }}
                            />
                          </div>
                        )}
                        {ws.status === "done" && (
                          <span className="text-[9px] text-surface-400 dark:text-white/30 hidden sm:inline">
                            {ws.step === "preprocessing" && "影像归一化 → 噪声滤除"}
                            {ws.step === "detection" && "YOLOv8 + ViT 双分支检测"}
                            {ws.step === "explainability" && "GradCAM 生成"}
                            {ws.step === "reasoning" && "LangChain Agent 链式推理"}
                            {ws.step === "report" && "结构化报告组装"}
                          </span>
                        )}
                      </div>
                      <span className="text-[9px] font-mono text-surface-400 flex-shrink-0 ml-2">
                        {ws.status === "pending"
                          ? "等待中"
                          : ws.status === "running"
                          ? "运行中..."
                          : ws.status === "done"
                          ? "✓"
                          : "✗"}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Summary after completion */}
              {workflow.every((s) => s.status === "done") && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 p-2.5 rounded-lg bg-green-500/10 border border-green-400/20 flex items-start gap-2"
                >
                  <svg className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-xs font-medium text-green-400">全部分析完成</p>
                    <p className="text-[10px] text-green-400/60 mt-0.5">
                      Agent 链式执行总耗时 4.2s | 通过 MCP 协议调用 Medical Toolkit
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Error state */}
              {workflow.some((s) => s.status === "error") && (
                <div className="mt-2 p-2.5 rounded-lg bg-red-500/10 border border-red-400/20 flex items-start gap-2">
                  <svg className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                  <p className="text-xs text-red-400">检测步骤发生错误，请重试</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ──────── Input Mode Switcher ──────── */
const InputModeButton = ({
  mode,
  active,
  onClick,
  icon,
  label,
}: {
  mode: InputMode;
  active: boolean;
  onClick: () => void;
  icon: string;
  label: string;
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
      active
        ? "bg-primary-500/20 text-primary-300 border border-primary-400/30"
        : "text-surface-400 hover:text-surface-200 border border-transparent hover:border-white/10"
    }`}
  >
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
    </svg>
    {label}
  </button>
);

/* ──────── Main Component ──────── */
export default function MedicalWorkspace() {
  const [inputMode, setInputMode] = useState<InputMode>("image");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [textInput, setTextInput] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [workflow, setWorkflow] = useState<WorkflowState[]>([
    { step: "preprocessing", status: "pending" },
    { step: "detection", status: "pending" },
    { step: "explainability", status: "pending" },
    { step: "reasoning", status: "pending" },
    { step: "report", status: "pending" },
  ]);
  const [activeTab, setActiveTab] = useState<ResultTab>("detection");
  const [doctorFeedback, setDoctorFeedback] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const [dragOver, setDragOver] = useState(false);

  /* Reset media when mode changes */
  useEffect(() => {
    if (inputMode !== "image" && inputMode !== "multimodal") {
      setImageFile(null);
      setImagePreview(null);
    }
    if (inputMode !== "video" && inputMode !== "video_text") {
      setVideoFile(null);
      setVideoPreview(null);
    }
  }, [inputMode]);

  const handleImageSelect = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleVideoSelect = (file: File) => {
    if (!file.type.startsWith("video/")) return;
    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (!file) return;
    if (file.type.startsWith("image/") && (inputMode === "image" || inputMode === "multimodal")) {
      handleImageSelect(file);
    } else if (file.type.startsWith("video/") && (inputMode === "video" || inputMode === "video_text")) {
      handleVideoSelect(file);
    }
  };

  const runAnalysis = async () => {
    if (analyzing) return;
    const needsImage = inputMode === "image" || inputMode === "multimodal";
    const needsText = inputMode === "text" || inputMode === "multimodal" || inputMode === "video_text";
    const needsVideo = inputMode === "video" || inputMode === "video_text";
    if (needsImage && !imageFile) return;
    if (needsVideo && !videoFile) return;
    if (needsText && !textInput.trim()) return;

    setAnalyzing(true);
    setFeedbackSubmitted(false);

    const steps: WorkflowStep[] = [
      "preprocessing",
      "detection",
      "explainability",
      "reasoning",
      "report",
    ];

    for (let i = 0; i < steps.length; i++) {
      setWorkflow((prev) =>
        prev.map((s) => (s.step === steps[i] ? { ...s, status: "running" } : s))
      );
      await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));

      if (steps[i] === "detection" && Math.random() < 0.05) {
        setWorkflow((prev) =>
          prev.map((s) => (s.step === steps[i] ? { ...s, status: "error" } : s))
        );
      } else {
        setWorkflow((prev) =>
          prev.map((s) => (s.step === steps[i] ? { ...s, status: "done" } : s))
        );
      }
    }

    setAnalyzing(false);
  };

  const resetWorkspace = () => {
    setImageFile(null);
    setImagePreview(null);
    setVideoFile(null);
    setVideoPreview(null);
    setTextInput("");
    setAnalyzing(false);
    setWorkflow(workflow.map((s) => ({ ...s, status: "pending" })));
    setActiveTab("detection");
    setDoctorFeedback("");
    setFeedbackSubmitted(false);
  };

  const handleFeedbackSubmit = () => {
    if (!doctorFeedback.trim()) return;
    setFeedbackSubmitted(true);
  };

  const showMediaUpload = inputMode === "image" || inputMode === "multimodal" || inputMode === "video" || inputMode === "video_text";
  const showTextInput = inputMode === "text" || inputMode === "multimodal" || inputMode === "video_text";
  const isVideoMode = inputMode === "video" || inputMode === "video_text";
  const hasResults = workflow.some((s) => s.status === "done");

  return (
    <section id="workspace" className="relative py-16 lg:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-50 via-surface-100/50 to-surface-50 dark:from-surface-950 dark:via-surface-900/50 dark:to-surface-950" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium glass-strong text-primary-600 dark:text-primary-300 border-primary-300/30 dark:border-primary-400/20 mb-4">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75v16.5m11.25-8.25H3m14.25 0a6 6 0 01-12 0m12 0a6 6 0 00-12 0" />
            </svg>
            临床 AI 工作台
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white">
            多模态医学影像{" "}
            <span className="text-gradient">智能诊断系统</span>
          </h2>
          <p className="mt-3 text-sm text-surface-500 dark:text-white/40 max-w-2xl mx-auto">
            集成图像分析、语言理解与知识推理，支持影像 + 临床文本联合分析，为医生提供可解释的决策支持
          </p>
        </motion.div>

        {/* Main workspace grid - enlarged input area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* ─────── LEFT: INPUT AREA (40%) + THINKING PROCESS ─────── */}
          <div className="lg:col-span-5 space-y-4">
            {/* Input mode selector - at top */}
            <div className="glass rounded-xl p-4 space-y-4">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-3-3v6m-7 4.5h14a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-14a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 005.5 19.5z" />
                </svg>
                <span className="text-xs font-semibold text-surface-500 dark:text-white/50 uppercase tracking-wider">
                  输入模式
                </span>
              </div>
            <div className="flex flex-wrap gap-1.5">
                <InputModeButton
                  mode="image"
                  active={inputMode === "image"}
                  onClick={() => setInputMode("image")}
                  icon="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                  label="图像输入"
                />
                <InputModeButton
                  mode="video"
                  active={inputMode === "video"}
                  onClick={() => setInputMode("video")}
                  icon="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
                  label="视频输入"
                />
                <InputModeButton
                  mode="text"
                  active={inputMode === "text"}
                  onClick={() => setInputMode("text")}
                  icon="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                  label="文本输入"
                />
                <InputModeButton
                  mode="multimodal"
                  active={inputMode === "multimodal"}
                  onClick={() => setInputMode("multimodal")}
                  icon="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  label="图像 + 文本"
                />
                <InputModeButton
                  mode="video_text"
                  active={inputMode === "video_text"}
                  onClick={() => setInputMode("video_text")}
                  icon="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
                  label="视频 + 文本"
                />
              </div>
            </div>

            {/* Media upload area - now supports both image and video */}
            {showMediaUpload && (
              <div className="glass rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                  </svg>
                  <span className="text-xs font-semibold text-surface-500 dark:text-white/50 uppercase tracking-wider">
                    {isVideoMode ? "视频上传" : "影像上传"}
                  </span>
                  {isVideoMode && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-500/10 text-accent-400 border border-accent-400/20 ml-auto">
                      MP4 / MOV / AVI / WebM
                    </span>
                  )}
                </div>

                {/* Image Preview */}
                {!isVideoMode && imagePreview ? (
                  <div className="relative group">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview(null);
                      }}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <p className="mt-1.5 text-[10px] text-surface-400 truncate">{imageFile?.name}</p>
                  </div>
                ) : isVideoMode && videoPreview ? (
                  /* Video Preview */
                  <div className="relative group">
                    <video
                      src={videoPreview}
                      controls
                      className="w-full h-48 object-cover rounded-lg bg-black"
                    >
                      您的浏览器不支持视频播放
                    </video>
                    <button
                      onClick={() => {
                        if (videoPreview) URL.revokeObjectURL(videoPreview);
                        setVideoFile(null);
                        setVideoPreview(null);
                      }}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <p className="mt-1.5 text-[10px] text-surface-400 truncate">{videoFile?.name}</p>
                  </div>
                ) : (
                  /* Drop zone */
                  <div
                    ref={dropRef}
                    onClick={() => {
                      if (isVideoMode) {
                        videoInputRef.current?.click();
                      } else {
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    className={`relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                      dragOver
                        ? "border-primary-400/50 bg-primary-500/5"
                        : "border-surface-300 dark:border-white/10 hover:border-primary-400/30"
                    }`}
                  >
                    <svg className="w-10 h-10 mx-auto text-surface-400 dark:text-white/30 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
                    </svg>
                    <p className="text-sm text-surface-400">
                      {isVideoMode ? "点击或拖拽视频文件" : "点击或拖拽影像文件"}
                    </p>
                    <p className="text-[10px] text-surface-500 mt-1">
                      {isVideoMode ? "MP4 / MOV / AVI / WebM" : "DICOM / JPEG / PNG / BMP"}
                    </p>
                    <input
                      ref={isVideoMode ? videoInputRef : fileInputRef}
                      type="file"
                      accept={isVideoMode ? "video/*" : "image/*,.dcm,.dicom"}
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          if (isVideoMode) {
                            handleVideoSelect(file);
                          } else {
                            handleImageSelect(file);
                          }
                        }
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Text input area (also wider now) */}
            {showTextInput && (
              <div className="glass rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                  </svg>
                  <span className="text-xs font-semibold text-surface-500 dark:text-white/50 uppercase tracking-wider">
                    临床文本
                  </span>
                </div>
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={
                    inputMode === "text"
                      ? "输入患者主诉、病史或影像描述...\n例如：患者男性，56岁，咳嗽2周，低热，有吸烟史"
                      : "可选：补充临床信息..."
                  }
                  rows={5}
                  className="w-full resize-none bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.08] rounded-lg p-3 text-sm text-surface-800 dark:text-white/80 placeholder:text-surface-400 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-all"
                />
              </div>
            )}

            {/* Analyze button */}
            <motion.button
              onClick={runAnalysis}
              disabled={
                analyzing ||
                ((inputMode === "image" || inputMode === "multimodal") && !imageFile) ||
                ((inputMode === "video" || inputMode === "video_text") && !videoFile) ||
                ((inputMode === "text" || inputMode === "multimodal" || inputMode === "video_text") && !textInput.trim())
              }
              whileHover={!analyzing ? { scale: 1.02 } : {}}
              whileTap={!analyzing ? { scale: 0.98 } : {}}
              className="w-full relative overflow-hidden rounded-xl py-3.5 px-6 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-400 hover:to-primary-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary-500/20"
            >
              {analyzing ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  分析中...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                  开始分析
                </span>
              )}

              {/* scanning line effect */}
              {analyzing && (
                <span className="absolute inset-0 overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-scan" />
                </span>
              )}
            </motion.button>

            {/* Reset button */}
            {hasResults && (
              <button
                onClick={resetWorkspace}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-medium text-surface-400 hover:text-surface-200 glass hover:bg-white/80 dark:hover:bg-white/[0.06] transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                </svg>
                重置分析
              </button>
            )}

            {/* ─────── COLLAPSIBLE THINKING PROCESS (replaces center panel) ─────── */}
            {(analyzing || hasResults) && (
              <ThinkingProcessPanel workflow={workflow} analyzing={analyzing} />
            )}
          </div>

          {/* ─────── RIGHT: Results Panel (60%) ─────── */}
          <div className="lg:col-span-7 space-y-4">
            {/* Tabs */}
            <div className="glass rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-4 h-4 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                </svg>
                <span className="text-sm font-semibold text-surface-900 dark:text-white">
                  分析结果
                </span>
              </div>

              {/* Tab buttons */}
              <div className="flex flex-wrap gap-1 mb-4">
                {([
                  { key: "detection", label: "检测结果" },
                  { key: "heatmap", label: "热力图" },
                  { key: "reasoning-chain", label: "推理链" },
                  { key: "report", label: "临床报告" },
                  { key: "video", label: "视频分析" },
                ] as { key: ResultTab; label: string }[]).map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                      activeTab === tab.key
                        ? "bg-primary-500/20 text-primary-300 border border-primary-400/30"
                        : "text-surface-400 hover:text-surface-200 border border-transparent hover:border-white/10"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="min-h-[320px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Detection Results */}
                    {activeTab === "detection" && (
                      <div className="space-y-3">
                        <div className="relative aspect-square bg-surface-900/50 rounded-lg overflow-hidden border border-white/[0.06]">
                          <svg className="w-full h-full" viewBox="0 0 256 256">
                            <rect width="256" height="256" fill="#0a0f1a" />
                            <ellipse cx="100" cy="140" rx="60" ry="80" fill="#1a2332" opacity="0.8" />
                            <ellipse cx="156" cy="140" rx="60" ry="80" fill="#1a2332" opacity="0.8" />
                            <ellipse cx="100" cy="140" rx="52" ry="72" fill="#0f172a" opacity="0.6" />
                            <ellipse cx="156" cy="140" rx="52" ry="72" fill="#0f172a" opacity="0.6" />
                            <rect x="122" y="50" width="12" height="30" rx="4" fill="#1a2332" opacity="0.5" />
                            <motion.rect
                              x="72" y="85" width="52" height="44"
                              fill="none" stroke="#4da6ff" strokeWidth="2"
                              className="animate-detection-box" rx="2"
                            />
                            <motion.rect
                              x="142" y="100" width="34" height="30"
                              fill="none" stroke="#7ef7e7" strokeWidth="2"
                              className="animate-roi-glow" rx="2"
                            />
                            <motion.rect
                              x="46" y="44" width="40" height="20"
                              fill="none" stroke="#7b8cff" strokeWidth="2"
                              className="animate-detection-box"
                              strokeDasharray="4 2" rx="2"
                            />
                            <text x="76" y="82" fill="#4da6ff" fontSize="7" fontWeight="bold">RUL 0.94</text>
                            <text x="146" y="97" fill="#7ef7e7" fontSize="7" fontWeight="bold">LUL 0.87</text>
                            <text x="50" y="42" fill="#7b8cff" fontSize="7" fontWeight="bold">Pleural 0.76</text>
                          </svg>
                          <div className="absolute inset-0 pointer-events-none overflow-hidden">
                            <div className="absolute left-0 right-0 h-0.5 bg-primary-400/30 animate-scan-line" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          {SAMPLE_DETECTIONS.map((d) => (
                            <div
                              key={d.label}
                              className="flex items-center justify-between p-2 rounded-lg bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.06]"
                            >
                              <div className="flex items-center gap-2">
                                <div
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    d.confidence > 0.85 ? "bg-red-400" : d.confidence > 0.7 ? "bg-amber-400" : "bg-green-400"
                                  }`}
                                />
                                <span className="text-xs font-medium text-surface-700 dark:text-white/70">
                                  {d.label}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono text-surface-400">
                                {(d.confidence * 100).toFixed(0)}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Heatmap */}
                    {activeTab === "heatmap" && (
                      <div className="space-y-3">
                        <div className="relative aspect-square bg-surface-900/50 rounded-lg overflow-hidden border border-white/[0.06]">
                          <svg className="w-full h-full" viewBox="0 0 256 256">
                            <rect width="256" height="256" fill="#0a0f1a" />
                            <ellipse cx="100" cy="140" rx="60" ry="80" fill="#1a2332" opacity="0.8" />
                            <ellipse cx="156" cy="140" rx="60" ry="80" fill="#1a2332" opacity="0.8" />
                            <ellipse cx="92" cy="112" rx="30" ry="24" fill="rgba(255,77,77,0.35)" />
                            <ellipse cx="92" cy="112" rx="22" ry="16" fill="rgba(255,150,50,0.25)" />
                            <ellipse cx="92" cy="112" rx="14" ry="10" fill="rgba(255,200,50,0.2)" />
                            <ellipse cx="162" cy="120" rx="20" ry="18" fill="rgba(255,77,77,0.25)" />
                            <ellipse cx="162" cy="120" rx="14" ry="12" fill="rgba(255,150,50,0.2)" />
                            <circle cx="128" cy="90" r="4" fill="rgba(77,166,255,0.2)" />
                            <circle cx="70" cy="160" r="6" fill="rgba(77,166,255,0.15)" />
                            <circle cx="180" cy="165" r="3" fill="rgba(77,166,255,0.15)" />
                            <rect x="10" y="230" width="236" height="8" rx="2" fill="url(#heatGrad)" />
                            <defs>
                              <linearGradient id="heatGrad" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#4da6ff" />
                                <stop offset="33%" stopColor="#7ef7e7" />
                                <stop offset="66%" stopColor="#ffb347" />
                                <stop offset="100%" stopColor="#ff4d4d" />
                              </linearGradient>
                            </defs>
                            <text x="10" y="228" fill="#ffffff40" fontSize="5">低</text>
                            <text x="228" y="228" fill="#ffffff40" fontSize="5" textAnchor="end">高</text>
                          </svg>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded-lg bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.06]">
                          <svg className="w-4 h-4 text-primary-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                          </svg>
                          <p className="text-[10px] text-surface-400">
                            GradCAM 热力图叠加显示模型关注的影像区域，红色区域表示对诊断结论贡献最大的像素位置
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Reasoning Chain */}
                    {activeTab === "reasoning-chain" && (
                      <div className="space-y-2">
                        {SAMPLE_REASONING_CHAIN.map((step, i) => (
                          <div
                            key={step.agent}
                            className="flex items-start gap-2.5 p-2 rounded-lg bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.06]"
                          >
                            <div className="flex-shrink-0 w-5 h-5 rounded text-[10px] font-bold bg-primary-500/20 text-primary-300 flex items-center justify-center">
                              {i + 1}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-surface-700 dark:text-white/70">
                                {step.agent}
                              </p>
                              <p className="text-[10px] text-surface-400 dark:text-white/40 mt-0.5 font-mono">
                                {step.action}
                              </p>
                            </div>
                          </div>
                        ))}
                        <div className="p-2 rounded-lg bg-primary-500/10 border border-primary-400/20 flex items-center gap-2">
                          <svg className="w-3.5 h-3.5 text-primary-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.58 5.58L3 18l6.58-6.58M13.59 6.41l-6.58 6.58L3 12l11.42-11.42M20.17 12l-5.59 5.59L18 21l6-6-3.83-3.83z" />
                          </svg>
                          <p className="text-[10px] text-primary-300">
                            推理引擎通过 LangChain 的 Agent Executor 调用 MCP Server 上的 MedicalToolkit 工具链
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Video Analysis */}
                    {activeTab === "video" && <VideoAnalysisCard />}

                    {/* Clinical Report */}
                    {activeTab === "report" && (
                      <div className="space-y-3">
                        <div className="p-3 rounded-lg bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.06] text-[11px] leading-relaxed whitespace-pre-wrap text-surface-700 dark:text-white/70 font-mono">
                          {SAMPLE_REPORT_TEXT}
                        </div>
                        <div className="flex gap-2">
                          <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-medium bg-primary-500/20 text-primary-300 border border-primary-400/30 hover:bg-primary-500/30 transition-all">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                            </svg>
                            导出报告
                          </button>
                          <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-medium bg-surface-100 dark:bg-white/[0.04] text-surface-400 border border-surface-200 dark:border-white/[0.08] hover:bg-surface-200 dark:hover:bg-white/[0.08] transition-all">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
                            </svg>
                            复制报告
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Doctor Feedback Panel */}
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400/20 to-accent-400/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-surface-900 dark:text-white">
                  医生反馈
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-400/20 ml-auto">
                  Human-in-the-Loop
                </span>
              </div>

              <textarea
                value={doctorFeedback}
                onChange={(e) => setDoctorFeedback(e.target.value)}
                placeholder="请输入对诊断结果的审核意见、修改建议或确认结论..."
                rows={2}
                className="w-full resize-none bg-surface-100 dark:bg-white/[0.04] border border-surface-200 dark:border-white/[0.08] rounded-lg p-2.5 text-xs text-surface-800 dark:text-white/80 placeholder:text-surface-400 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
              />

              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" className="w-3 h-3 rounded border-surface-300 dark:border-white/20 bg-surface-100 dark:bg-white/[0.04] text-amber-500 focus:ring-amber-500/30" />
                    <span className="text-[10px] text-surface-400">确认结果</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input type="checkbox" className="w-3 h-3 rounded border-surface-300 dark:border-white/20 bg-surface-100 dark:bg-white/[0.04] text-red-500 focus:ring-red-500/30" />
                    <span className="text-[10px] text-surface-400">建议修改</span>
                  </label>
                </div>

                <motion.button
                  onClick={handleFeedbackSubmit}
                  disabled={!doctorFeedback.trim() || feedbackSubmitted}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-amber-500/20 text-amber-300 border border-amber-400/30 hover:bg-amber-500/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1.5"
                >
                  {feedbackSubmitted ? (
                    <>
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      已提交
                    </>
                  ) : (
                    <>
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                      </svg>
                      提交反馈
                    </>
                  )}
                </motion.button>
              </div>

              {feedbackSubmitted && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 text-[10px] text-green-400 flex items-center gap-1"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  反馈已记录，Agent 将在下一次分析中参考您的意见
                </motion.p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}