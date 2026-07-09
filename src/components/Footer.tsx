/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Download, Globe, Shield, Scale, Mail, Github, Heart } from 'lucide-react';

interface FooterProps {
  theme: 'dark' | 'light';
  onChangeSection: (section: any) => void;
}

export default function Footer({ theme, onChangeSection }: FooterProps) {
  const isDark = theme === 'dark';
  const year = new Date().getFullYear();

  return (
    <footer className={`w-full border-t transition-all ${
      isDark 
        ? 'bg-black/40 border-white/5 text-zinc-500' 
        : 'bg-gray-50 border-gray-150 text-gray-600'
    }`}>
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* FOUR COLUMN GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Brand & Desc */}
          <div className="space-y-4">
            <button
              onClick={() => onChangeSection('downloader')}
              className="flex items-center gap-2 font-display font-bold text-base text-gray-900 dark:text-white cursor-pointer focus:outline-none"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/20">
                <Download className="h-4 w-4" />
              </span>
              <span className="tracking-tight uppercase">Instant Downloader</span>
            </button>
            <p className="text-xs leading-relaxed font-light text-zinc-400">
              Premium cloud-based scraper to extract high-resolution video clips or clean MP3 audio tracks instantly. Free from redirects, subscriptions, or paywalls.
            </p>
          </div>

          {/* Column 2: Tools Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center gap-1.5">
              <Download className="h-3.5 w-3.5 text-indigo-400" /> Utility Tools
            </h4>
            <div className="flex flex-col gap-2 text-xs">
              {[
                { label: 'TikTok Downloader', action: 'downloader' },
                { label: 'YouTube Converter', action: 'downloader' },
                { label: 'Instagram Reels Saver', action: 'downloader' },
                { label: 'Pinterest Photo Saver', action: 'downloader' }
              ].map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => onChangeSection(link.action)}
                  className="text-left hover:text-indigo-400 transition-colors cursor-pointer focus:outline-none text-zinc-400"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Platform Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-fuchsia-400" /> Resources
            </h4>
            <div className="flex flex-col gap-2 text-xs">
              {[
                { label: 'Features Overview', action: 'features' },
                { label: 'SEO Blog & Guides', action: 'blog' },
                { label: 'Faq Answers', action: 'faq' },
                { label: 'About Us', action: 'about' }
              ].map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => onChangeSection(link.action)}
                  className="text-left hover:text-indigo-400 transition-colors cursor-pointer focus:outline-none text-zinc-400"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 4: Legal & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center gap-1.5">
              <Scale className="h-3.5 w-3.5 text-emerald-400" /> Compliance
            </h4>
            <div className="flex flex-col gap-2 text-xs">
              {[
                { label: 'Privacy Policy', action: 'privacy' },
                { label: 'Terms of Service', action: 'terms' },
                { label: 'DMCA Take-down', action: 'dmca' },
                { label: 'Contact Support', action: 'contact' }
              ].map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => onChangeSection(link.action)}
                  className="text-left hover:text-indigo-400 transition-colors cursor-pointer focus:outline-none text-zinc-400"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* COMPLIANCE DISCLAIMER STATEMENT */}
        <div className="border-t border-current/5 pt-8 text-[10px] text-zinc-500 leading-relaxed text-center font-light">
          <p>
            <strong>Disclaimer Note:</strong> Instant Download is an independent scraping platform. We do not host, store, or archive copyright-protected file databases on our servers. All downloads are generated in real-time as customized streams utilizing direct, public platform endpoints. Users are strictly responsible for securing appropriate creator credentials before saving and utilizing files for commercial layouts.
          </p>
        </div>

        {/* COPYRIGHT SIGNATURE BAR */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs pt-2">
          <p className="text-zinc-500">© {year} Instant Download Hub. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-zinc-500">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-current animate-pulse" />
            <span>for high-performance web</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
