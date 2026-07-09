/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Smartphone, Zap, Shield, HelpCircle, Flame, Star, Compass, Music, Film, Layers, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { PlatformType } from '../types';

interface FeaturesProps {
  theme: 'dark' | 'light';
  onSelectPlatformFromFeatures: (platform: PlatformType) => void;
  totalParsed: number;
}

export default function Features({ theme, onSelectPlatformFromFeatures, totalParsed }: FeaturesProps) {
  const isDark = theme === 'dark';

  const stats = [
    { label: 'Total Media Saved', value: `${(totalParsed / 1000).toFixed(1)}k+`, desc: 'Successfully extracted assets' },
    { label: 'Avg Download Speed', value: '45.2 MB/s', desc: 'Sustained server bandwidth' },
    { label: 'Platform Satisfaction', value: '99.8%', desc: 'Based on 5-star user votes' },
    { label: 'Active Edge Nodes', value: '14 Countries', desc: 'Proximity cloud routing' },
  ];

  const platforms = [
    { id: 'youtube' as PlatformType, name: 'YouTube', icon: '📹', color: 'from-red-500/10 to-red-500/20 border-red-500/10 text-red-500', desc: 'Extract Full HD videos or standalone high-fidelity MP3 tracks.' },
    { id: 'tiktok' as PlatformType, name: 'TikTok', icon: '🎵', color: 'from-teal-500/10 to-teal-500/20 border-teal-500/10 text-teal-400', desc: 'Strip out bouncing watermarks instantly for pristine review.' },
    { id: 'instagram' as PlatformType, name: 'Instagram', icon: '📸', color: 'from-pink-500/10 to-pink-500/20 border-pink-500/10 text-pink-500', desc: 'Secure full-resolution Reels, standard posts, or story slides.' },
    { id: 'twitter' as PlatformType, name: 'X / Twitter', icon: '🐦', color: 'from-blue-400/10 to-blue-400/20 border-blue-400/10 text-blue-400', desc: 'Save high-definition video feeds or animated graphic loops.' },
    { id: 'pinterest' as PlatformType, name: 'Pinterest', icon: '📌', color: 'from-red-600/10 to-red-600/20 border-red-600/10 text-red-600', desc: 'Save original image visual boards and dynamic looping clips.' },
    { id: 'facebook' as PlatformType, name: 'Facebook', icon: '👥', color: 'from-indigo-600/10 to-indigo-600/20 border-indigo-600/10 text-indigo-500', desc: 'Download community video broadcasts or personal memories.' },
    { id: 'vimeo' as PlatformType, name: 'Vimeo', icon: '🎬', color: 'from-sky-500/10 to-sky-500/20 border-sky-500/10 text-sky-400', desc: 'Grab high-fidelity cinematic video logs and short films.' },
  ];

  const coreFeatures = [
    {
      title: 'Ultra-Fast Extraction',
      desc: 'Our distributed edge crawler parses source platforms in under 0.8 seconds to deliver instant, unthrottled direct downloads.',
      icon: <Zap className="h-6 w-6 text-emerald-400" />,
      colorClass: 'bg-emerald-500/10 text-emerald-400'
    },
    {
      title: 'No Signups Ever',
      desc: 'We operate on a 100% anonymous framework. No emails, subscriptions, or credit card configurations. Complete immediate access.',
      icon: <Shield className="h-6 w-6 text-blue-400" />,
      colorClass: 'bg-blue-500/10 text-blue-400'
    },
    {
      title: 'HD Quality Retention',
      desc: 'We never compress or downscale your files. We grab the absolute highest native stream published by the creator.',
      icon: <Layers className="h-6 w-6 text-orange-400" />,
      colorClass: 'bg-orange-500/10 text-orange-400'
    },
    {
      title: 'Watermark Stripper',
      desc: 'Our dynamic engine parses TikTok clips and strips the bouncing watermark so you get a clean video layout.',
      icon: <Film className="h-6 w-6 text-purple-400" />,
      colorClass: 'bg-purple-500/10 text-purple-400'
    },
    {
      title: 'Standalone Audio Extraction',
      desc: 'Extract and isolate the master audio track into a pristine 320kbps MP3 file. Perfect for building custom sound boards.',
      icon: <Music className="h-6 w-6 text-pink-400" />,
      colorClass: 'bg-pink-500/10 text-pink-400'
    },
    {
      title: 'Device Independent',
      desc: 'Fully optimized for iOS Safari, Android Chrome, and desktop platforms. Enjoy smooth native browser download responses.',
      icon: <Smartphone className="h-6 w-6 text-indigo-400" />,
      colorClass: 'bg-indigo-500/10 text-indigo-400'
    }
  ];

  return (
    <div className="w-full space-y-24 py-12">
      {/* STATISTICS SECTION */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 border text-center transition-all duration-300 hover:scale-[1.02] ${
                isDark 
                  ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                  : 'bg-white border-gray-100 shadow-sm hover:shadow'
              }`}
            >
              <p className="text-3xl md:text-4xl font-display font-bold tracking-tight text-indigo-400">{stat.value}</p>
              <p className={`text-sm font-semibold mt-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{stat.label}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SUPPORTED PLATFORMS SECTION */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Supported Providers
          </span>
          <h2 className="text-3xl font-display font-bold mt-3 tracking-tight text-gray-900 dark:text-white">
            Universal Crawler Nodes
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
            Our system auto-detects links from all major publishing spaces. Select a provider badge to view custom features or paste directly above.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {platforms.map((plat) => (
            <button
              key={plat.id}
              onClick={() => onSelectPlatformFromFeatures(plat.id)}
              className={`group text-left p-5 rounded-2xl border bg-gradient-to-br ${plat.color} transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{plat.icon}</span>
                <span className="text-[10px] font-mono uppercase tracking-wider bg-current/10 px-2 py-0.5 rounded">
                  Active Edge
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:underline">
                {plat.name} Downloader
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                {plat.desc}
              </p>
            </button>
          ))}

          {/* Coming Soon Card */}
          <div className={`p-5 rounded-2xl border border-dashed flex flex-col justify-center items-center text-center ${
            isDark ? 'border-white/10 bg-white/5' : 'border-gray-200 bg-gray-50'
          }`}>
            <span className="text-2xl mb-1">🛸</span>
            <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500">More Platforms Coming</p>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">LinkedIn, Reddit, Threads</p>
          </div>
        </div>
      </section>

      {/* DETAILED FEATURE GRID */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Premium Experience
          </span>
          <h2 className="text-3xl font-display font-bold mt-3 tracking-tight text-gray-900 dark:text-white">
            High-Performance Architecture
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
            Engineered with modern cloud protocols, we deliver a cleaner downloader experience than legacy tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreFeatures.map((feat, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-5 border hover:bg-white/10 transition-colors cursor-default ${
                isDark 
                  ? 'bg-white/5 border-white/10' 
                  : 'bg-white border-gray-100 shadow-sm'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${feat.colorClass}`}>
                {feat.icon}
              </div>
              <h3 className={`font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{feat.title}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US - DETAILED EXPLAINER */}
      <section className="max-w-5xl mx-auto px-4">
        <div className={`rounded-3xl border overflow-hidden p-8 md:p-12 relative ${
          isDark 
            ? 'bg-[#0c0c0e] border-white/10' 
            : 'bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-white border-gray-150'
        }`}>
          <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 to-transparent pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative">
            <div>
              <span className="text-xs font-mono tracking-wider uppercase text-indigo-400">Security & Speed First</span>
              <h2 className="text-2xl md:text-3xl font-display font-bold mt-2 tracking-tight text-gray-900 dark:text-white">
                How We Safeguard Your Experience
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3 leading-relaxed">
                Most other downloader sites force you through 4-5 redirects, prompt for suspicious extension installs, or use cryptojackers to steal your processor speed.
              </p>
              
              <div className="space-y-4 mt-6">
                <div className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 dark:text-white">Clean Sandbox Isolation</h4>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">All external parsing queries execute inside our isolated cloud containers. Your computer never interacts directly with unsafe platform script layers.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 dark:text-white">Zero Cookies Retained</h4>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">We do not set user identifiers or track your download links on-disk. All download histories are stored completely inside your own local browser storage.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={`rounded-2xl p-6 border ${isDark ? 'bg-black/40 border-white/5' : 'bg-white border-gray-150'} shadow-inner`}>
              <h3 className="text-sm font-semibold mb-3 text-gray-900 dark:text-white">Our Free Downloader vs. The Others</h3>
              <div className="space-y-3.5 font-mono text-[11px]">
                <div className="flex justify-between border-b pb-2 border-dashed border-current/10 opacity-70">
                  <span>Feature</span>
                  <span className="text-indigo-400">Instant Download</span>
                  <span className="text-red-500">Other Sites</span>
                </div>
                <div className="flex justify-between border-b pb-2 border-dashed border-current/10">
                  <span className="opacity-75">Redirect Advertisements</span>
                  <span className="text-indigo-400 font-bold">🚫 Zero Ads</span>
                  <span className="text-red-500">⚠️ Constant Popups</span>
                </div>
                <div className="flex justify-between border-b pb-2 border-dashed border-current/10">
                  <span className="opacity-75">Account / Login</span>
                  <span className="text-indigo-400 font-bold">🚫 No signup</span>
                  <span className="text-red-500">⚠️ Required for HD</span>
                </div>
                <div className="flex justify-between border-b pb-2 border-dashed border-current/10">
                  <span className="opacity-75">1080p Full HD</span>
                  <span className="text-indigo-400 font-bold">✅ Free Access</span>
                  <span className="text-red-500">⚠️ Paywalled</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-75">MP3 Isolator</span>
                  <span className="text-indigo-400 font-bold">✅ Yes (320kbps)</span>
                  <span className="text-red-500">⚠️ Broken codecs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
