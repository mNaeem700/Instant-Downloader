/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sun, Moon, Sliders, Menu, X, Sparkles, Download, HelpCircle, Newspaper, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: 'downloader' | 'blog' | 'faq' | 'features' | 'admin' | 'about' | 'privacy' | 'terms' | 'dmca' | 'contact';
  onChangeSection: (section: any) => void;
}

export default function Navbar({ theme, onToggleTheme, activeSection, onChangeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const isDark = theme === 'dark';

  const menuItems = [
    { id: 'downloader', label: 'Downloader', icon: <Download className="h-4 w-4" /> },
    { id: 'features', label: 'Features', icon: <Sparkles className="h-4 w-4" /> },
    { id: 'blog', label: 'Blog', icon: <Newspaper className="h-4 w-4" /> },
    { id: 'faq', label: 'FAQs', icon: <HelpCircle className="h-4 w-4" /> },
  ];

  return (
    <nav className={`w-full sticky top-0 z-50 transition-all border-b ${
      isDark 
        ? 'bg-black/20 border-white/5 backdrop-blur-md text-white' 
        : 'bg-white/80 border-gray-150 backdrop-blur-md text-gray-950'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* BRAND LOGO */}
          <button
            onClick={() => {
              onChangeSection('downloader');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 font-display font-bold text-lg cursor-pointer focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/20">
              <Download className="h-4.5 w-4.5" />
            </span>
            <span className="tracking-tight uppercase">
              Instant<span className="text-indigo-400">Download</span>
            </span>
          </button>

          {/* DESKTOP NAV CONTROLS */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onChangeSection(item.id)}
                  className={`text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer relative py-1 ${
                    activeSection === item.id 
                      ? 'text-indigo-400' 
                      : isDark ? 'text-zinc-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-400 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 border-l border-current/10 pl-4">
              {/* THEME TOGGLE */}
              <button
                onClick={onToggleTheme}
                className="p-2 rounded-xl bg-current/5 hover:bg-current/10 transition-colors cursor-pointer"
                aria-label="Toggle theme color"
                title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDark ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-600" />}
              </button>

              {/* ADMIN PANEL HOOK */}
              <button
                onClick={() => onChangeSection('admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  activeSection === 'admin'
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'bg-transparent border-current/10 hover:bg-current/5 text-zinc-400 hover:text-white'
                }`}
                title="Open platform admin settings console"
              >
                <Sliders className="h-3.5 w-3.5" /> Admin
              </button>
            </div>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="flex items-center gap-2 md:hidden">
            {/* THEME TOGGLE */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-current/5 hover:bg-current/10 transition-colors"
              aria-label="Toggle theme color"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-blue-600" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-current/5 hover:bg-current/10 transition-colors"
              aria-label="Open menu drawer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {mobileMenuOpen && (
        <div className={`md:hidden px-4 pt-2 pb-6 space-y-4 border-t ${
          isDark ? 'bg-brand-dark-card/95 border-white/5' : 'bg-white border-gray-150 shadow-lg'
        }`}>
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onChangeSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                  activeSection === item.id 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'bg-transparent hover:bg-current/5'
                }`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </div>

          <div className="border-t border-current/10 pt-4 flex flex-col gap-2">
            <button
              onClick={() => {
                onChangeSection('admin');
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                activeSection === 'admin' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-transparent hover:bg-current/5'
              }`}
            >
              <Sliders className="h-4 w-4" /> Administrative Console
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
