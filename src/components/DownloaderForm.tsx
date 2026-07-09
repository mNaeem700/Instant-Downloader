/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link2, Trash2, Clipboard, ArrowRight, Video, Sparkles, Youtube, Instagram, Twitter, Music, HelpCircle, Check, Loader2 } from 'lucide-react';
import { PlatformType } from '../types';

interface DownloaderFormProps {
  theme: 'dark' | 'light';
  onSubmitUrl: (url: string) => void;
  isLoading: boolean;
  initialUrl?: string;
}

export default function DownloaderForm({ theme, onSubmitUrl, isLoading, initialUrl = '' }: DownloaderFormProps) {
  const isDark = theme === 'dark';
  const [url, setUrl] = React.useState(initialUrl);
  const [platform, setPlatform] = React.useState<PlatformType>('unknown');
  const [copiedSuccess, setCopiedSuccess] = React.useState(false);

  React.useEffect(() => {
    if (initialUrl) {
      setUrl(initialUrl);
      detectPlatformFromText(initialUrl);
    }
  }, [initialUrl]);

  // Handle detection
  const detectPlatformFromText = (text: string) => {
    const t = text.toLowerCase().trim();
    if (!t) {
      setPlatform('unknown');
      return;
    }
    if (t.includes('youtube.com') || t.includes('youtu.be')) setPlatform('youtube');
    else if (t.includes('tiktok.com')) setPlatform('tiktok');
    else if (t.includes('instagram.com')) setPlatform('instagram');
    else if (t.includes('twitter.com') || t.includes('x.com')) setPlatform('twitter');
    else if (t.includes('pinterest.com') || t.includes('pin.it')) setPlatform('pinterest');
    else if (t.includes('facebook.com') || t.includes('fb.watch')) setPlatform('facebook');
    else if (t.includes('vimeo.com')) setPlatform('vimeo');
    else setPlatform('unknown');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUrl(val);
    detectPlatformFromText(val);
  };

  const handleClear = () => {
    setUrl('');
    setPlatform('unknown');
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
        detectPlatformFromText(text);
        setCopiedSuccess(true);
        setTimeout(() => setCopiedSuccess(false), 2000);
      }
    } catch (err) {
      // Fallback if browser blocks clipboard access in iframe
      console.warn('Clipboard read blocked by browser security inside sandbox iframe.');
      // Display a subtle instruction
      alert('Please use standard keyboard shortcut Ctrl+V or Cmd+V to paste link directly.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim() && !isLoading) {
      onSubmitUrl(url.trim());
    }
  };

  // Quick preset links for demo convenience
  const presets = [
    { label: 'TikTok Reel', url: 'https://www.tiktok.com/@creator/video/73210459382' },
    { label: 'Instagram Post', url: 'https://www.instagram.com/reel/C120489502/' },
    { label: 'YouTube Video', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  ];

  // Helper: Get icon badge for input
  const getPlatformBadge = () => {
    switch (platform) {
      case 'youtube':
        return <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-red-600/10 text-red-500 border border-red-500/10">📹 YouTube</span>;
      case 'tiktok':
        return <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/10">🎵 TikTok</span>;
      case 'instagram':
        return <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-pink-500/10 text-pink-500 border border-pink-500/10">📸 Instagram</span>;
      case 'twitter':
        return <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/10">🐦 X.com</span>;
      case 'pinterest':
        return <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-red-700/10 text-red-600 border border-red-700/10">📌 Pinterest</span>;
      case 'facebook':
        return <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-indigo-600/10 text-indigo-500 border border-indigo-600/10">👥 Facebook</span>;
      case 'vimeo':
        return <span className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/10">🎬 Vimeo</span>;
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 text-center space-y-8">
      {/* HERO COPYWRITING */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <Sparkles className="h-3 w-3 inline mr-0.5" /> FAST, UNLIMITED & SECURE • 4K SUPPORT
        </div>
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-b from-gray-900 to-gray-500 dark:from-white dark:to-zinc-500">
          INSTANT <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500">DOWNLOAD</span>
        </h1>
        
        <p className="text-xs sm:text-sm md:text-base text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
          The ultimate multi-platform media downloader. Paste links from TikTok, Instagram, YouTube, X, and Pinterest to immediately extract high-definition video or audio files.
        </p>
      </div>

      {/* SEARCH AND DETECTOR HUB */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl mx-auto relative">
        <div className="w-full relative group">
          {isDark && (
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-fuchsia-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-500 pointer-events-none" />
          )}
          <div className={`rounded-xl border p-2 flex flex-col sm:flex-row items-center gap-2 shadow-2xl relative transition-all duration-300 ${
            isDark 
              ? 'bg-[#0c0c0e] border-white/10 focus-within:border-indigo-500/30' 
              : 'bg-white border-gray-250 focus-within:border-indigo-500/40 focus-within:ring-2 focus-within:ring-indigo-500/5'
          }`}>
            
            <div className="flex-1 w-full flex items-center gap-3 px-3">
              <Link2 className="h-5 w-5 text-zinc-500 shrink-0" />
              
              <input
                type="url"
                required
                value={url}
                onChange={handleInputChange}
                className="w-full bg-transparent border-none text-sm focus:outline-none focus:ring-0 text-gray-900 dark:text-white font-sans placeholder-zinc-600"
                placeholder="Paste media link here (e.g. https://www.tiktok.com/@username/video/...)"
              />

              {/* Platform Dynamic Indicator badge */}
              {getPlatformBadge()}

              {/* Reset button */}
              {url && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1 rounded-lg hover:bg-current/10 text-zinc-500 hover:text-red-500 transition-colors cursor-pointer"
                  aria-label="Clear input"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}

              {/* Manual Paste helper button */}
              <button
                type="button"
                onClick={handlePaste}
                className="px-3 py-1.5 rounded-lg border border-current/10 bg-current/5 hover:bg-current/10 text-xs font-semibold text-zinc-400 hover:text-indigo-400 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                title="Paste clipboard link"
              >
                {copiedSuccess ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Clipboard className="h-3.5 w-3.5" />}
                <span className="hidden md:inline">Paste</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={!url || isLoading}
              className={`w-full sm:w-auto px-6 py-3.5 sm:py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer shrink-0 shadow-xl ${
                !url || isLoading
                  ? 'bg-zinc-800 text-zinc-500 opacity-50 cursor-not-allowed'
                  : isDark 
                    ? 'bg-white text-black hover:bg-zinc-200' 
                    : 'bg-zinc-950 text-white hover:bg-zinc-800'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Analyzing Nodes
                </>
              ) : (
                <>
                  Download <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Preset link helpers for convenience */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] md:text-xs">
          <span className="text-zinc-500">Quick Test Templates:</span>
          {presets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setUrl(preset.url);
                detectPlatformFromText(preset.url);
              }}
              className="px-2.5 py-1 rounded-lg border border-current/5 bg-current/5 hover:bg-current/10 hover:border-current/10 text-zinc-400 font-semibold transition-all cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}
