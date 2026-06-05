"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

/* ───────── Type definitions ───────── */
type FileCategory = "image" | "dicom" | "video" | null;

interface UploadedFileInfo {
  file: File;
  preview: string | null;
  category: FileCategory;
}

const ACCEPTED_TYPES = {
  image: [".jpg", ".jpeg", ".png", ".bmp", ".tiff", ".tif"],
  dicom: [".dcm"],
  video: [".mp4", ".mov", ".avi", ".webm"],
};

const ALL_ACCEPT = [
  ...ACCEPTED_TYPES.image,
  ...ACCEPTED_TYPES.dicom,
  ...ACCEPTED_TYPES.video,
].join(",");

function getFileCategory(file: File): FileCategory {
  const name = file.name.toLowerCase();
  const ext = name.split(".").pop() || "";
  if (["jpg", "jpeg", "png", "bmp", "tiff", "tif"].includes(ext)) return "image";
  if (ext === "dcm") return "dicom";
  if (["mp4", "mov", "avi", "webm"].includes(ext)) return "video";
  return null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileTypeLabel(category: FileCategory): string {
  switch (category) {
    case "image": return "医学影像";
    case "dicom": return "DICOM";
    case "video": return "医学视频";
    default: return "未知";
  }
}

export default function UploadSection() {
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<UploadedFileInfo | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const handleClick = () => fileInputRef.current?.click();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = useCallback((file: File) => {
    const category = getFileCategory(file);
    if (!category) return;

    setUploadedFile(null);

    // Generate preview
    let preview: string | null = null;
    if (category === "image") {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedFile({ file, preview: reader.result as string, category });
        simulateUpload();
      };
      reader.readAsDataURL(file);
      return;
    } else if (category === "video") {
      preview = URL.createObjectURL(file);
      setUploadedFile({ file, preview, category });
      simulateUpload();
      return;
    } else {
      // DICOM — no real preview, show placeholder
      setUploadedFile({ file, preview: null, category });
      simulateUpload();
    }
  }, []);

  const simulateUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setUploaded(true);
      setTimeout(() => setUploaded(false), 3000);
    }, 2000);
  };

  return (
    <section id="upload" className="relative py-24 lg:py-32 overflow-hidden" ref={sectionRef}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-500/[0.02] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium glass-strong text-primary-600 dark:text-primary-300 border-primary-300/30 dark:border-primary-400/20 mb-6">
            多模态支持
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white">
            上传
            <span className="text-gradient">医学数据</span>
          </h2>
          <p className="mt-4 text-sm text-surface-500 dark:text-white/40">
            支持图像、DICOM 医学影像、视频多种模态的 AI 智能分析
          </p>
        </motion.div>

        {/* Icon row — modality icons */}
        <div className="flex items-center justify-center gap-6 mb-10">
          {[
            { icon: "📷", label: "图像", types: "JPG / PNG / BMP" },
            { icon: "🩻", label: "DICOM", types: ".dcm" },
            { icon: "🎥", label: "视频", types: "MP4 / MOV / WebM" },
          ].map((mod) => (
            <motion.div
              key={mod.label}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400/[0.08] to-accent-400/[0.08] border border-primary-400/15 flex items-center justify-center text-xl mb-1.5">
                {mod.icon}
              </div>
              <span className="text-[11px] font-medium text-primary-300">{mod.label}</span>
              <span className="text-[9px] text-surface-500 dark:text-white/30 font-mono">{mod.types}</span>
            </motion.div>
          ))}
        </div>

        {/* Upload area */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <div
            onClick={handleClick}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative p-8 lg:p-12 rounded-2xl text-center cursor-pointer transition-all duration-300
              ${dragOver
                ? "glass-glow border-primary-400/40 scale-[1.02]"
                : "glass hover:bg-white/80 dark:hover:bg-white/[0.06]"
              }
              gradient-border
            `}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept={ALL_ACCEPT}
              className="hidden"
              onChange={handleFileSelect}
            />

            {/* ── File preview / upload icon ── */}
            {uploadedFile && !uploading && !uploaded ? (
              /* File info card when file is selected but not yet uploading */
              <div className="text-left">
                <div className="flex items-start gap-4">
                  {/* Preview thumbnail */}
                  <div className="w-24 h-20 rounded-lg overflow-hidden bg-surface-800 flex-shrink-0 border border-white/[0.06]">
                    {uploadedFile.category === "image" && uploadedFile.preview ? (
                      <img
                        src={uploadedFile.preview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : uploadedFile.category === "video" && uploadedFile.preview ? (
                      <video
                        src={uploadedFile.preview}
                        className="w-full h-full object-cover"
                        muted
                        autoPlay
                        loop
                        playsInline
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-surface-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  {/* File details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-900 dark:text-white truncate">
                      {uploadedFile.file.name}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-1.5">
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-300 border border-primary-400/20 font-mono">
                        {getFileTypeLabel(uploadedFile.category)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-surface-200 dark:bg-white/[0.04] text-surface-500 dark:text-white/40 border border-surface-200 dark:border-white/[0.06] font-mono">
                        {formatFileSize(uploadedFile.file.size)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-surface-200 dark:bg-white/[0.04] text-surface-500 dark:text-white/40 border border-surface-200 dark:border-white/[0.06] font-mono">
                        {(uploadedFile.file.type || "").split("/").pop()?.toUpperCase() || uploadedFile.file.name.split(".").pop()?.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Upload icon */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400/10 to-accent-400/10 border border-primary-400/20 mb-6">
                  {uploading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    >
                      <svg className="w-8 h-8 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                      </svg>
                    </motion.div>
                  ) : uploaded ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </motion.div>
                  ) : (
                    <svg className="w-8 h-8 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                  )}
                </div>

                {/* Upload text */}
                {uploading ? (
                  <div>
                    <p className="text-lg font-medium text-surface-900 dark:text-white mb-2">正在分析数据...</p>
                    <div className="max-w-xs mx-auto h-1.5 rounded-full bg-surface-200 dark:bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-400"
                        animate={{ width: ["0%", "100%"] }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                ) : uploaded ? (
                  <div>
                    <p className="text-lg font-medium text-green-400 mb-1">分析完成!</p>
                    <p className="text-sm text-surface-500 dark:text-white/40">正在跳转到诊断报告...</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-lg font-medium text-surface-900 dark:text-white mb-2">
                      <span className="text-primary-300">点击上传</span> 或拖拽文件到此处
                    </p>
                    <p className="text-sm text-surface-500 dark:text-white/40">
                      支持图像、DICOM 医学影像、视频文件
                    </p>
                  </div>
                )}
              </>
            )}

            {/* Supported formats */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/30 border border-surface-200 dark:border-white/[0.06] font-mono">
                JPG
              </span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/30 border border-surface-200 dark:border-white/[0.06] font-mono">
                PNG
              </span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/30 border border-surface-200 dark:border-white/[0.06] font-mono">
                BMP
              </span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/30 border border-surface-200 dark:border-white/[0.06] font-mono">
                TIFF
              </span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-primary-400/60 border border-primary-400/20 font-mono">
                DICOM
              </span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/30 border border-surface-200 dark:border-white/[0.06] font-mono">
                MP4
              </span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/30 border border-surface-200 dark:border-white/[0.06] font-mono">
                MOV
              </span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/30 border border-surface-200 dark:border-white/[0.06] font-mono">
                AVI
              </span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/30 border border-surface-200 dark:border-white/[0.06] font-mono">
                WebM
              </span>
            </div>
          </div>

          {/* Security note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-6 text-xs text-surface-400 dark:text-white/20 flex items-center justify-center gap-1.5"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            数据加密传输，符合 HIPAA 和 GDPR 标准
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}