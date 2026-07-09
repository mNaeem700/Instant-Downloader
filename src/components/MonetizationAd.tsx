/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Sparkles, X } from 'lucide-react';

interface MonetizationAdProps {
  type: 'top' | 'sidebar' | 'inline' | 'sticky-mobile' | 'footer';
  theme: 'dark' | 'light';
  onCloseSticky?: () => void;
}

export default function MonetizationAd({ type, theme, onCloseSticky }: MonetizationAdProps) {
  const [adDismissed, setAdDismissed] = React.useState(false);

  if (adDismissed) return null;

  const isDark = theme === 'dark';

  const containerClasses = {
    top: 'w-full max-w-4xl mx-auto my-6 p-4 rounded-xl text-center border overflow-hidden relative min-h-[90px] flex flex-col justify-center items-center',
    sidebar: 'w-full p-4 rounded-xl text-center border overflow-hidden relative min-h-[250px] flex flex-col justify-center items-center',
    inline: 'w-full max-w-2xl mx-auto my-8 p-6 rounded-xl text-center border overflow-hidden relative min-h-[120px] flex flex-col justify-center items-center',
    'sticky-mobile': 'fixed bottom-0 left-0 right-0 z-50 p-3 text-center border-t overflow-hidden min-h-[60px] flex justify-between items-center md:hidden backdrop-blur-md',
    footer: 'w-full max-w-5xl mx-auto mt-12 p-4 rounded-xl text-center border overflow-hidden relative min-h-[90px] flex flex-col justify-center items-center'
  }[type];

  const sizeLabels = {
    top: 'Leaderboard (728x90)',
    sidebar: 'Medium Rectangle (300x250)',
    inline: 'Banner (468x60)',
    'sticky-mobile': 'Mobile Banner (320x50)',
    footer: 'Large Leaderboard (970x90)'
  }[type];

  const backgroundStyle = isDark
    ? 'bg-gradient-to-r from-blue-950/20 via-purple-950/10 to-emerald-950/20 border-white/5 text-gray-300'
    : 'bg-gradient-to-r from-blue-50/50 via-purple-50/30 to-emerald-50/50 border-gray-200 text-gray-700';

  return (
    <div className={`${containerClasses} ${backgroundStyle} transition-all duration-300 shadow-sm hover:shadow-md group`}>
      {/* Background ambient light */}
      <div className="absolute inset-0 bg-radial-gradient from-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {type === 'sticky-mobile' ? (
        <>
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-500">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-gray-900 dark:text-white">Sponsored Placement</p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400">Support our free high-speed downloaders</p>
            </div>
          </div>
          <button
            onClick={() => {
              setAdDismissed(true);
              if (onCloseSticky) onCloseSticky();
            }}
            className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            aria-label="Dismiss ad"
          >
            <X className="h-4 w-4" />
          </button>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-1.5 text-[10px] font-medium tracking-wider uppercase opacity-60">
            <Shield className="h-3 w-3 text-blue-500" />
            <span>Ad Advertisement Placeholder</span>
          </div>
          
          <div className="py-2">
            <p className="text-sm font-semibold tracking-tight text-gray-900 dark:text-white">
              {type === 'sidebar' ? 'Your Ad Here • Reach Millions' : 'Fast, Clean & Secure Free Access'}
            </p>
            <p className="text-xs opacity-80 mt-1 max-w-md">
              {type === 'sidebar' 
                ? 'Promote your brand on one of the premium downloader hubs. Highly targeted tech audience.' 
                : 'Ad networks can be easily linked here. Layout keeps download operations premium.'}
            </p>
          </div>

          <div className="text-[10px] font-mono opacity-50 px-2 py-0.5 rounded border border-current/10 bg-current/5">
            {sizeLabels}
          </div>
        </div>
      )}
    </div>
  );
}
