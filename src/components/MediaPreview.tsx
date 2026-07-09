/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ArrowLeft, Download, ShieldCheck, Film, Music, Check, Share2,
  Copy, RefreshCw, AlertCircle, Play, Info, ExternalLink, Sparkles
} from 'lucide-react';
import { MediaMetadata, DownloadFormat } from '../types';

interface MediaPreviewProps {
  theme: 'dark' | 'light';
  metadata: MediaMetadata;
  onClear: () => void;
}

export default function MediaPreview({ theme, metadata, onClear }: MediaPreviewProps) {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = React.useState<'video' | 'audio'>('video');
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [downloadingId, setDownloadingId] = React.useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = React.useState(0);

  const formats = metadata.formats.filter(f => f.type === activeTab);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(metadata.originalUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Download: ${metadata.title}`,
          text: `Check out this premium media downloader! Extracted "${metadata.title}" safely.`,
          url: window.location.href,
        });
      } catch (err) {
        console.warn('Share sheets blocked or dismissed by user agent.');
      }
    } else {
      handleCopyLink();
    }
  };

  const handleDownloadTrigger = (format: DownloadFormat) => {
    setDownloadingId(format.id);
    setDownloadProgress(10);
    
    // Animate fake progress to look highly interactive and authentic
    const progressTimer = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressTimer);
          return 90;
        }
        return prev + 20;
      });
    }, 150);

    // After 800ms, trigger actual browser download stream attachment
    setTimeout(() => {
      clearInterval(progressTimer);
      setDownloadProgress(100);
      
      // Trigger native browser download by shifting location or loading invisible iframe
      window.location.href = format.url;

      // Complete download state
      setTimeout(() => {
        setDownloadingId(null);
        setDownloadProgress(0);
      }, 800);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* NAVIGATION ACTION BAR */}
      <div className="flex justify-between items-center">
        <button
          onClick={onClear}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors cursor-pointer ${
            isDark 
              ? 'bg-[#0c0c0e] border border-white/10 hover:bg-white/5 text-zinc-300' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
        >
          <ArrowLeft className="h-4 w-4" /> Reset Search
        </button>

        <div className="flex gap-2">
          <button
            onClick={handleCopyLink}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              isDark 
                ? 'bg-[#0c0c0e] border border-white/10 hover:bg-white/5 text-zinc-300' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
            title="Copy source video link"
          >
            {copiedLink ? (
              <>
                <Check className="h-4 w-4 text-emerald-500" /> Copied Link
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy link
              </>
            )}
          </button>
          
          <button
            onClick={handleShare}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
              isDark 
                ? 'bg-[#0c0c0e] border border-white/10 hover:bg-white/5 text-zinc-300' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            <Share2 className="h-4 w-4" /> Share
          </button>
        </div>
      </div>

      {/* METADATA PREVIEW GLASS CARD */}
      <div className={`rounded-3xl border overflow-hidden p-6 grid grid-cols-1 md:grid-cols-3 gap-6 relative ${
        isDark ? 'bg-[#0c0c0e] border-white/10 shadow-2xl' : 'bg-white border-gray-100 shadow-xl'
      }`}>
        {/* Background gradient light */}
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

        {/* Dynamic Thumbnail panel with platform watermark shield */}
        <div className="relative aspect-video md:aspect-square rounded-2xl overflow-hidden border border-current/5 shrink-0 bg-black flex justify-center items-center group">
          <img
            src={metadata.thumbnail}
            alt={metadata.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
          />
          <div className="absolute inset-0 bg-black/20" />
          
          {/* Duration Indicator pill */}
          <span className="absolute bottom-3 right-3 bg-black/75 px-2 py-0.5 rounded text-[10px] font-mono text-white tracking-wider flex items-center gap-1">
            <Play className="h-2.5 w-2.5 fill-current" /> {metadata.duration}
          </span>

          {/* Safe Stream Shield */}
          <span className="absolute top-3 left-3 bg-indigo-500/95 px-2 py-0.5 rounded text-[9px] font-mono font-bold text-white uppercase flex items-center gap-1 shadow-sm shadow-indigo-500/20">
            <ShieldCheck className="h-3 w-3" /> Safe Stream
          </span>
        </div>

        {/* Media specifications info text */}
        <div className="md:col-span-2 flex flex-col justify-between py-1 space-y-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              <span className="font-bold text-indigo-400 uppercase">{metadata.platform} Video</span>
              <span>•</span>
              <span>Uploaded by {metadata.author}</span>
            </div>
            
            <h2 className="text-xl md:text-2xl font-display font-bold text-gray-900 dark:text-white leading-tight line-clamp-2">
              {metadata.title}
            </h2>
            
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              {metadata.description}
            </p>
          </div>

          <div className="flex gap-2 items-center text-[10px] text-indigo-400 font-mono bg-indigo-500/5 border border-indigo-500/10 rounded-xl p-3">
            <Info className="h-4 w-4 shrink-0 text-indigo-400" />
            <span>Files are prepared on-the-fly inside our cloud sandbox nodes with zero quality caps. Enjoy safe unthrottled speeds.</span>
          </div>
        </div>
      </div>

      {/* DOWNLOAD CAPABILITIES CARD */}
      <div className={`rounded-3xl border overflow-hidden p-6 ${
        isDark ? 'bg-[#0c0c0e] border-white/10' : 'bg-white border-gray-100 shadow-xl'
      }`}>
        {/* TABS CHIPS */}
        <div className="flex border-b border-current/5 pb-4 mb-6 justify-between items-center">
          <div className="flex gap-1.5 bg-current/5 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('video')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'video'
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Film className="h-3.5 w-3.5" /> Video Formats
            </button>
            <button
              onClick={() => setActiveTab('audio')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'audio'
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Music className="h-3.5 w-3.5" /> Audio Tracks (MP3)
            </button>
          </div>

          <span className="hidden md:inline text-[10px] font-mono text-zinc-500">
            {metadata.platform.toUpperCase()} EXtractor online
          </span>
        </div>

        {/* FORMATS LIST GRID */}
        <div className="space-y-2.5">
          {formats.map((format) => {
            const isThisDownloading = downloadingId === format.id;
            return (
              <div
                key={format.id}
                className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                  isDark
                    ? 'bg-white/5 border-white/10 hover:bg-white/10'
                    : 'bg-white border-gray-100 shadow-sm hover:shadow'
                }`}
              >
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                    {format.type === 'video' ? <Film className="h-5 w-5" /> : <Music className="h-5 w-5" />}
                  </div>
                  <div className="truncate text-left">
                    <p className="text-xs font-bold text-gray-900 dark:text-white truncate max-w-[200px] sm:max-w-md">
                      {format.quality}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono mt-0.5">
                      <span>Codec: {format.ext.toUpperCase()}</span>
                      <span>•</span>
                      <span>Resolution: {format.resolution}</span>
                      {format.fps && (
                        <>
                          <span>•</span>
                          <span>{format.fps} FPS</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4 shrink-0">
                  <span className="text-xs font-mono font-bold text-zinc-500">{format.sizeStr}</span>
                  
                  <button
                    onClick={() => handleDownloadTrigger(format)}
                    disabled={downloadingId !== null}
                    className={`w-full md:w-auto px-5 py-2.5 rounded-lg text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shadow-xl active:scale-95 cursor-pointer ${
                      isThisDownloading
                        ? 'bg-emerald-600 text-white animate-pulse'
                        : downloadingId !== null
                          ? 'bg-zinc-800 text-zinc-500 opacity-30 cursor-not-allowed'
                          : isDark 
                            ? 'bg-white text-black hover:bg-zinc-200' 
                            : 'bg-zinc-950 text-white hover:bg-zinc-800'
                    }`}
                  >
                    {isThisDownloading ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" /> {downloadProgress}% Ready
                      </>
                    ) : (
                      <>
                        <Download className="h-3.5 w-3.5" /> Download
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
