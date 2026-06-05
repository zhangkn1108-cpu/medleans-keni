import React from "react";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Medleans — 多模态医疗 AI Agent 分析平台",
  description:
    "基于 Hermes 的多模态医疗 AI Agent 平台。支持 显微镜图片、CT、MRI、X 光、病理切片的智能识别与可解释诊断。AI Agent 工作流，多模态推理，Human-in-the-Loop。",
  keywords: [
    "medical AI",
    "multi-modal AI",
    "AI Agent",
    "CT analysis",
    "MRI analysis",
    "pathology AI",
    "medical imaging",
    "AI diagnostics",
    "healthcare AI",
    "Medleans",
  ],
  openGraph: {
    title: "Medleans — 多模态医疗 AI Agent 分析平台",
    description:
      "基于 Hermes 的多模态医疗 AI Agent 平台。AI Agent 工作流，多模态推理，Human-in-the-Loop。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-surface-50 dark:bg-surface-950">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}