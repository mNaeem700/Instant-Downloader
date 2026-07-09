/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, FileText, Info, Mail, AlertTriangle, CloudOff, ArrowLeft, RefreshCw, CheckCircle, Smartphone, Download, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface LayoutProps {
  theme: 'dark' | 'light';
  onNavigateHome: () => void;
}

export function AboutPage({ theme, onNavigateHome }: LayoutProps) {
  const isDark = theme === 'dark';
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <button onClick={onNavigateHome} className="flex items-center gap-2 text-sm font-medium mb-8 text-blue-500 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Downloader
      </button>
      <div className={`rounded-2xl p-8 border ${isDark ? 'bg-white/[0.02] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-700'} shadow-xl`}>
        <div className="flex items-center gap-3 mb-6">
          <Info className="h-8 w-8 text-blue-500" />
          <h1 className="text-3xl font-display font-bold tracking-tight text-gray-900 dark:text-white">About Instant Download</h1>
        </div>
        <p className="text-lg leading-relaxed mb-6 font-light">
          <strong>Instant Download</strong> is the internet's most premium, anonymous, and lightning-fast media scraper. Created with a vision of clean visual layouts and absolute functional simplicity, we remove the friction of downloading free-use public video and audio.
        </p>
        <p className="mb-6">
          Most online media downloaders are cluttered with invasive redirect ads, browser extensions prompts, or paywalls. We choose a different path: professional Swiss-style typography, zero accounts, and immediate downloads. Our server parses your URL, strips watermarks where applicable, and serves high-definition MP4/MP3 files directly onto your device.
        </p>
        <h2 className="text-xl font-display font-semibold mt-8 mb-4 text-gray-900 dark:text-white">Our Core Principles</h2>
        <ul className="space-y-3 list-none p-0">
          <li className="flex items-start gap-2.5">
            <span className="h-5 w-5 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0 mt-0.5">✓</span>
            <div><strong>Zero Logins:</strong> No email, no registration, no password required. Immediate download capabilities.</div>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="h-5 w-5 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0 mt-0.5">✓</span>
            <div><strong>Maximum Security:</strong> We do not host your file archives or log original social link user ownerships. Your session data is processed on-the-fly and wiped immediately.</div>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="h-5 w-5 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0 mt-0.5">✓</span>
            <div><strong>Ultra-High Resolution:</strong> We always grab the absolute highest quality stream published by the original source (such as 1080p Full HD and crystal-clear 320kbps MP3 tracks).</div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage({ theme, onNavigateHome }: LayoutProps) {
  const isDark = theme === 'dark';
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <button onClick={onNavigateHome} className="flex items-center gap-2 text-sm font-medium mb-8 text-blue-500 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Downloader
      </button>
      <div className={`rounded-2xl p-8 border ${isDark ? 'bg-white/[0.02] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-700'} shadow-xl`}>
        <div className="flex items-center gap-3 mb-6">
          <Shield className="h-8 w-8 text-blue-500" />
          <h1 className="text-3xl font-display font-bold tracking-tight text-gray-900 dark:text-white">Privacy Policy</h1>
        </div>
        <p className="text-sm opacity-60 mb-6">Last Updated: July 9, 2026</p>
        <p className="mb-4">
          At <strong>Instant Download</strong>, user privacy is not an afterthought—it is our primary design objective. Because we require no register logins, we have zero profiles, trackers, or email logs to trade.
        </p>
        <h2 className="text-xl font-display font-semibold mt-8 mb-4 text-gray-900 dark:text-white">1. Information We Do NOT Collect</h2>
        <p className="mb-4">
          We do not collect names, email addresses, credit cards, telephone numbers, IP records, or location details. Your downloads are absolutely anonymous and locally controlled.
        </p>
        <h2 className="text-xl font-display font-semibold mt-8 mb-4 text-gray-900 dark:text-white">2. Temporary Cookies & Local Browser Storage</h2>
        <p className="mb-4">
          We utilize standard HTML5 Local Storage inside your browser to persist your "Favorite Downloads" and "Recent Searches" history logs. This data is stored strictly on your device and is never uploaded to our servers. You can wipe this data at any time by clearing your browser cache.
        </p>
        <h2 className="text-xl font-display font-semibold mt-8 mb-4 text-gray-900 dark:text-white">3. Third Party Advertisers</h2>
        <p className="mb-4">
          If we host ad placeholders in the future, these platforms may read technical device data (such as screen aspect ratios or browser agents) to serve relevant non-intrusive ads. No personally identifiable details are shared.
        </p>
      </div>
    </div>
  );
}

export function TermsPage({ theme, onNavigateHome }: LayoutProps) {
  const isDark = theme === 'dark';
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <button onClick={onNavigateHome} className="flex items-center gap-2 text-sm font-medium mb-8 text-blue-500 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Downloader
      </button>
      <div className={`rounded-2xl p-8 border ${isDark ? 'bg-white/[0.02] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-700'} shadow-xl`}>
        <div className="flex items-center gap-3 mb-6">
          <FileText className="h-8 w-8 text-blue-500" />
          <h1 className="text-3xl font-display font-bold tracking-tight text-gray-900 dark:text-white">Terms of Service</h1>
        </div>
        <p className="text-sm opacity-60 mb-6">Last Updated: July 9, 2026</p>
        <p className="mb-4">
          By accessing and using <strong>Instant Download</strong>, you express complete consent to comply with our conditions. If you do not agree to these regulations, please refrain from using our utility.
        </p>
        <h2 className="text-xl font-display font-semibold mt-8 mb-4 text-gray-900 dark:text-white">1. Permitted Use</h2>
        <p className="mb-4">
          Our service is provided to facilitate the temporary retrieval of public web content for private, personal, educational, and creative critique/fair-use purposes. You represent that you are the lawful owner or have explicit, direct consent from the original media authors before storing copyright-protected files.
        </p>
        <h2 className="text-xl font-display font-semibold mt-8 mb-4 text-gray-900 dark:text-white">2. Prohibited Exploits</h2>
        <p className="mb-4">
          You are strictly forbidden from repackaging downloaded media for commercial distribution, hosting automated extraction bots that stress our servers, or attempting to compromise server security configurations.
        </p>
      </div>
    </div>
  );
}

export function DmcaPage({ theme, onNavigateHome }: LayoutProps) {
  const isDark = theme === 'dark';
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <button onClick={onNavigateHome} className="flex items-center gap-2 text-sm font-medium mb-8 text-blue-500 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Downloader
      </button>
      <div className={`rounded-2xl p-8 border ${isDark ? 'bg-white/[0.02] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-700'} shadow-xl`}>
        <div className="flex items-center gap-3 mb-6">
          <Shield className="h-8 w-8 text-red-500" />
          <h1 className="text-3xl font-display font-bold tracking-tight text-gray-900 dark:text-white">DMCA Copyright Policy</h1>
        </div>
        <p className="mb-4">
          <strong>Instant Download</strong> respects intellectual property rights and intellectual creations. We do not host, store, or cache media assets on our servers—all downloads act as dynamic streams from public platform source nodes.
        </p>
        <p className="mb-4">
          If you identify your content being indexed through our crawler and wish to block parsing capabilities for your URL structures, you may file a formal DMCA Take-Down notice.
        </p>
        <h2 className="text-xl font-display font-semibold mt-8 mb-4 text-gray-900 dark:text-white">How to File a Notice</h2>
        <p className="mb-4">Please email our compliance officers at <strong>dmca@instantdownload.com</strong> containing:</p>
        <ul className="space-y-2 list-disc pl-6 mb-6">
          <li>Verification of the copyrighted work claimed to have been infringed.</li>
          <li>Detailed list of matching social media URLs.</li>
          <li>Your contact name, business address, and telephone number.</li>
          <li>A statement indicating "good faith belief that use of the material is not authorized."</li>
        </ul>
        <p className="text-sm opacity-80">Our compliance team will block associated media extractions within 24 business hours.</p>
      </div>
    </div>
  );
}

export function ContactPage({ theme, onNavigateHome }: LayoutProps) {
  const isDark = theme === 'dark';
  const [formSubmitted, setFormSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6">
      <button onClick={onNavigateHome} className="flex items-center gap-2 text-sm font-medium mb-8 text-blue-500 hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Downloader
      </button>
      <div className={`rounded-2xl p-8 border ${isDark ? 'bg-white/[0.02] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-700'} shadow-xl`}>
        <div className="flex items-center gap-3 mb-6">
          <Mail className="h-8 w-8 text-blue-500" />
          <h1 className="text-3xl font-display font-bold tracking-tight text-gray-900 dark:text-white">Contact Us</h1>
        </div>
        
        {formSubmitted ? (
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-500 mb-4">
              <CheckCircle className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Message Dispatched!</h2>
            <p className="text-sm opacity-80 mb-6">Thank you for your feedback. Our platform support team will respond within 48 hours.</p>
            <button onClick={() => setFormSubmitted(false)} className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-colors">
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2 opacity-80">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border-gray-300 dark:border-white/10 dark:focus:border-blue-500"
                placeholder="Alex Smith"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2 opacity-80">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border-gray-300 dark:border-white/10 dark:focus:border-blue-500"
                placeholder="alex@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2 opacity-80">Your Message</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border-gray-300 dark:border-white/10 dark:focus:border-blue-500"
                placeholder="Ask us a technical question or suggest platform source support..."
              />
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-md shadow-blue-600/10 active:scale-[0.98]">
              Dispatch Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// =========================================================
// ERROR AND UTILITY VIEWS
// =========================================================

export function NotFoundPage({ onNavigateHome }: { onNavigateHome: () => void }) {
  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center text-center p-6">
      <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-red-500/10 text-red-500 mb-6">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h1 className="text-4xl font-display font-bold mb-3 tracking-tight text-white">404 - Page Missing</h1>
      <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
        The route you are trying to visit has either moved, expired, or been stripped for copyright safety. Let's redirect you back to the core parser hub.
      </p>
      <button onClick={onNavigateHome} className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </button>
    </div>
  );
}

export function ServerErrorPage({ onNavigateHome }: { onNavigateHome: () => void }) {
  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center text-center p-6">
      <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-amber-500/10 text-amber-500 mb-6">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h1 className="text-4xl font-display font-bold mb-3 tracking-tight text-white">500 - Server Overloaded</h1>
      <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
        Our media extraction scrapers are currently facing massive bandwidth demands. All download safety nodes are online, but parsing is lagging.
      </p>
      <button onClick={onNavigateHome} className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all flex items-center gap-2">
        <RefreshCw className="h-4 w-4 animate-spin" /> Retry Connection
      </button>
    </div>
  );
}

export function OfflinePage({ onNavigateHome }: { onNavigateHome: () => void }) {
  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center text-center p-6">
      <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-blue-500/10 text-blue-500 mb-6">
        <CloudOff className="h-8 w-8" />
      </div>
      <h1 className="text-4xl font-display font-bold mb-3 tracking-tight text-white">Offline Mode Active</h1>
      <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
        You are currently disconnected from the internet. You can still browse your offline Favorite Downloads list or install the app onto your phone deck.
      </p>
      <button onClick={onNavigateHome} className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all">
        Access Local History
      </button>
    </div>
  );
}

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = React.useState<any>(null);
  const [installed, setInstalled] = React.useState(false);

  React.useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });

    window.addEventListener('appinstalled', () => {
      setInstalled(true);
      setDeferredPrompt(null);
    });
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (installed) {
    return (
      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center justify-between text-left max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <Check className="h-5 w-5 text-emerald-500 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-white">Instant Download Installed</p>
            <p className="text-[10px] text-gray-400">PWA deck shortcut has been successfully configured.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel border-white/5 rounded-2xl p-6 text-left max-w-lg mx-auto shadow-lg relative overflow-hidden group">
      <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 to-transparent pointer-events-none" />
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
            <Smartphone className="h-5 w-5" />
          </span>
          <div>
            <h4 className="text-sm font-semibold text-white">Install Instant Downloader App</h4>
            <p className="text-xs text-gray-400 mt-0.5">Add to Home Screen for instant copy-paste and notification alerts.</p>
          </div>
        </div>
        <button
          onClick={handleInstallClick}
          className="w-full sm:w-auto px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95"
        >
          <Download className="h-3.5 w-3.5" /> Install App
        </button>
      </div>
    </div>
  );
}
