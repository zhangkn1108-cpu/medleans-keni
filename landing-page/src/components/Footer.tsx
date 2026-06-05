"use client";

import { motion } from "framer-motion";

const footerLinks = {
  产品: ["功能特性", "价格方案", "API 文档", "更新日志"],
  支持: ["帮助中心", "文档", "教程", "FAQ"],
  公司: ["关于我们", "团队", "合作", "联系我们"],
  合规: ["隐私政策", "服务条款", "HIPAA", "GDPR"],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-surface-200 dark:border-white/[0.06]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-surface-100 dark:to-surface-950" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <motion.a
              href="#hero"
              className="flex items-center gap-2.5 group mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <svg className="w-8 h-8" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="16" stroke="currentColor" className="text-primary-400" strokeWidth="1" opacity="0.3" fill="none" />
                <rect x="14.5" y="7" width="7" height="22" rx="2" className="fill-primary-500" />
                <rect x="7" y="14.5" width="22" height="7" rx="2" className="fill-primary-500" />
                <circle cx="18" cy="18" r="4" className="fill-white dark:fill-surface-950" />
                <line x1="18" y1="4" x2="18" y2="7" className="stroke-accent-400" strokeWidth="1" opacity="0.5" />
                <line x1="18" y1="29" x2="18" y2="32" className="stroke-accent-400" strokeWidth="1" opacity="0.5" />
                <line x1="32" y1="18" x2="29" y2="18" className="stroke-accent-400" strokeWidth="1" opacity="0.5" />
                <line x1="4" y1="18" x2="7" y2="18" className="stroke-accent-400" strokeWidth="1" opacity="0.5" />
                <circle cx="28" cy="28" r="1.5" className="fill-accent-400" opacity="0.6" />
                <circle cx="8" cy="28" r="1.5" className="fill-accent-400" opacity="0.4" />
                <circle cx="28" cy="8" r="1.5" className="fill-accent-400" opacity="0.4" />
                <circle cx="8" cy="8" r="1.5" className="fill-accent-400" opacity="0.6" />
              </svg>
              <span className="font-display text-lg font-bold text-surface-900 dark:text-white tracking-tight">
                Med<span className="text-primary-500">leans</span>
              </span>
            </motion.a>
            <p className="text-sm text-surface-500 dark:text-white/30 leading-relaxed max-w-xs">
              前沿医学影像 AI 分析平台，赋能精准病理诊断与研究。
            </p>

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {[
                { name: "GitHub", path: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" },
                { name: "Twitter", path: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" },
                { name: "LinkedIn", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="group w-9 h-9 rounded-lg glass flex items-center justify-center hover:bg-white/80 dark:hover:bg-white/[0.08] transition-all"
                >
                  <svg
                    className="w-4 h-4 text-surface-400 dark:text-white/30 group-hover:text-primary-500 dark:group-hover:text-white/60 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-surface-600 dark:text-white/60 mb-4 tracking-wide">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-surface-400 dark:text-white/30 hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-surface-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-400 dark:text-white/20">
            &copy; {new Date().getFullYear()} Medleans. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-surface-400 dark:text-white/20">
            AI 赋能医学影像分析
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-100 dark:bg-white/[0.04] text-surface-400 dark:text-white/20 border border-surface-200 dark:border-white/[0.06] font-mono">
              v2.0.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}