/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  BarChart, TrendingUp, Download, Eye, Globe, Smartphone,
  Settings, Newspaper, HelpCircle, Save, Plus, Trash2, Check,
  Sliders, Sparkles, ShieldCheck, AlertCircle
} from 'lucide-react';
import { AnalyticsStats, BlogPost, FaqItem } from '../types';

interface AdminDashboardProps {
  theme: 'dark' | 'light';
  blogPosts: BlogPost[];
  faqs: FaqItem[];
  onAddBlogPost: (newPost: Partial<BlogPost>) => void;
  onDeleteBlogPost: (id: string) => void;
  onAddFaq: (newFaq: Partial<FaqItem>) => void;
  onDeleteFaq: (id: string) => void;
}

export default function AdminDashboard({
  theme,
  blogPosts,
  faqs,
  onAddBlogPost,
  onDeleteBlogPost,
  onAddFaq,
  onDeleteFaq
}: AdminDashboardProps) {
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = React.useState<'analytics' | 'settings' | 'blog' | 'faq'>('analytics');
  
  // Real-time server simulation variables
  const [stats, setStats] = React.useState<AnalyticsStats | null>(null);
  const [loading, setLoading] = React.useState(true);

  // Settings State
  const [settings, setSettings] = React.useState({
    siteName: 'Instant Download',
    siteSlogan: 'Premium Multi-Platform Media Downloader',
    siteDescription: 'The ultimate video and audio extractor. Safe, lightning fast, free, and no signups required.',
    allowVimeo: true,
    allowPinterest: true,
    enableAutoClipboard: true,
  });
  const [settingsSaved, setSettingsSaved] = React.useState(false);

  // Add Blog Post Form State
  const [newPost, setNewPost] = React.useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Guides',
    tags: 'TikTok, Watermark, Video'
  });
  const [postSuccess, setPostSuccess] = React.useState(false);

  // Add FAQ Form State
  const [newFaq, setNewFaq] = React.useState({
    question: '',
    answer: '',
    category: 'Compatibility'
  });
  const [faqSuccess, setFaqSuccess] = React.useState(false);

  // Fetch Stats and configurations on mount
  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/analytics/dashboard');
        const data = await res.json();
        setStats(data);
        
        const setRes = await fetch('/api/admin/settings');
        const setConfig = await setRes.json();
        if (setConfig) setSettings(setConfig);
        
        setLoading(false);
      } catch (e) {
        console.error('Error fetching admin data:', e);
        setLoading(false);
      }
    };
    fetchStats();

    // Poll stats every 10s to look active
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (res.ok) {
        setSettingsSaved(true);
        setTimeout(() => setSettingsSaved(false), 3000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPost.title && newPost.content && newPost.excerpt) {
      onAddBlogPost({
        title: newPost.title,
        excerpt: newPost.excerpt,
        content: newPost.content,
        category: newPost.category,
        tags: newPost.tags.split(',').map(t => t.trim()),
        coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800'
      });
      setNewPost({ title: '', excerpt: '', content: '', category: 'Guides', tags: 'TikTok, Watermark, Video' });
      setPostSuccess(true);
      setTimeout(() => setPostSuccess(false), 3000);
    }
  };

  const handleCreateFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFaq.question && newFaq.answer) {
      onAddFaq({
        question: newFaq.question,
        answer: newFaq.answer,
        category: newFaq.category
      });
      setNewFaq({ question: '', answer: '', category: 'Compatibility' });
      setFaqSuccess(true);
      setTimeout(() => setFaqSuccess(false), 3000);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-24 text-center">
        <Sliders className="h-8 w-8 text-blue-500 animate-spin mb-4" />
        <p className="text-sm text-gray-500">Hydrating Enterprise Analytics Board...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6">
      {/* HEADER ROW */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/10 text-blue-500">
              <Sliders className="h-4.5 w-4.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-500 font-mono">Platform Admin Panel</span>
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-gray-900 dark:text-white mt-1">Console Dashboard</h1>
        </div>

        {/* ADMIN TAB NAVIGATION CHIPS */}
        <div className="flex gap-1 bg-current/5 p-1 rounded-xl">
          {[
            { id: 'analytics', label: 'Analytics', icon: <TrendingUp className="h-3.5 w-3.5" /> },
            { id: 'settings', label: 'Settings', icon: <Settings className="h-3.5 w-3.5" /> },
            { id: 'blog', label: 'Blog Manager', icon: <Newspaper className="h-3.5 w-3.5" /> },
            { id: 'faq', label: 'FAQ Manager', icon: <HelpCircle className="h-3.5 w-3.5" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* TAB: ANALYTICS */}
      {/* ========================================================= */}
      {activeTab === 'analytics' && stats && (
        <div className="space-y-6">
          {/* STATS HIGHLIGHTS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-white/[0.01] border-white/5' : 'bg-white border-gray-100 shadow-sm'}`}>
              <div className="flex justify-between items-start mb-2 text-gray-500">
                <span className="text-xs font-semibold">Accumulated Downloads</span>
                <Download className="h-4.5 w-4.5 text-blue-500" />
              </div>
              <p className="text-2xl font-display font-bold text-gray-900 dark:text-white">{stats.totalDownloads.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-1 text-[10px] text-emerald-500 font-mono">
                <span>+12.4% vs yesterday</span>
              </div>
            </div>

            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-white/[0.01] border-white/5' : 'bg-white border-gray-100 shadow-sm'}`}>
              <div className="flex justify-between items-start mb-2 text-gray-500">
                <span className="text-xs font-semibold">Active Visitors</span>
                <Eye className="h-4.5 w-4.5 text-purple-500" />
              </div>
              <p className="text-2xl font-display font-bold text-gray-900 dark:text-white">{stats.totalVisitors.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-1 text-[10px] text-emerald-500 font-mono">
                <span>+8.2% vs yesterday</span>
              </div>
            </div>

            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-white/[0.01] border-white/5' : 'bg-white border-gray-100 shadow-sm'}`}>
              <div className="flex justify-between items-start mb-2 text-gray-500">
                <span className="text-xs font-semibold">Popular Platform</span>
                <Globe className="h-4.5 w-4.5 text-emerald-500" />
              </div>
              <p className="text-2xl font-display font-bold text-gray-900 dark:text-white uppercase">
                {stats.platformStats[0]?.platform || 'YouTube'}
              </p>
              <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-500 font-mono">
                <span>Representing {stats.platformStats[0]?.percentage}% of traffic</span>
              </div>
            </div>

            <div className={`p-5 rounded-2xl border ${isDark ? 'bg-white/[0.01] border-white/5' : 'bg-white border-gray-100 shadow-sm'}`}>
              <div className="flex justify-between items-start mb-2 text-gray-500">
                <span className="text-xs font-semibold">Primary Formats File</span>
                <Smartphone className="h-4.5 w-4.5 text-amber-500" />
              </div>
              <p className="text-2xl font-display font-bold text-gray-900 dark:text-white">MP4 HD</p>
              <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-500 font-mono">
                <span>{stats.formatStats[0]?.count.toLocaleString()} file downloads</span>
              </div>
            </div>
          </div>

          {/* TWO COLUMN GRID FOR SVG CHARTS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* AREA CHART: DOWNLOADS OVER TIME */}
            <div className={`lg:col-span-2 p-6 rounded-2xl border ${isDark ? 'bg-white/[0.01] border-white/5' : 'bg-white border-gray-100 shadow-sm'}`}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-6">Extraction Transactions Rate (Jul 01 - Jul 09)</h3>
              
              {/* Handcrafted Responsive SVG Area Chart */}
              <div className="w-full h-48 relative">
                <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(255,255,255,0.03)" strokeDasharray="3" />

                  {/* SVG Area fill gradient definition */}
                  <defs>
                    <linearGradient id="glowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Filled Area */}
                  <path
                    d="M 10 170 Q 75 140, 140 150 T 270 120 T 400 90 T 530 50 L 590 30 L 590 190 L 10 190 Z"
                    fill="url(#glowGrad)"
                  />

                  {/* Line Path */}
                  <path
                    d="M 10 170 Q 75 140, 140 150 T 270 120 T 400 90 T 530 50 L 590 30"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Dot Highlights */}
                  <circle cx="590" cy="30" r="5" fill="#3b82f6" />
                </svg>

                {/* X Axis Labels */}
                <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-2">
                  <span>Jul 01</span>
                  <span>Jul 03</span>
                  <span>Jul 05</span>
                  <span>Jul 07</span>
                  <span>Jul 09</span>
                </div>
              </div>
            </div>

            {/* RADIAL PLATFORM PIE/DONUT */}
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/[0.01] border-white/5' : 'bg-white border-gray-100 shadow-sm'}`}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Crawler Distribution</h3>
              <div className="space-y-3.5">
                {stats.platformStats.map((plat) => (
                  <div key={plat.platform} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-gray-900 dark:text-white capitalize">{plat.platform}</span>
                      <span className="text-gray-500 dark:text-gray-400 font-mono">{plat.count.toLocaleString()} ({plat.percentage}%)</span>
                    </div>
                    {/* Visual Bar percentage */}
                    <div className="h-2 w-full rounded-full bg-current/5 overflow-hidden">
                      <div
                        style={{ width: `${plat.percentage}%` }}
                        className={`h-full rounded-full bg-gradient-to-r ${
                          plat.platform === 'youtube' ? 'from-red-500 to-red-600' :
                          plat.platform === 'tiktok' ? 'from-teal-400 to-teal-500' :
                          plat.platform === 'instagram' ? 'from-pink-500 to-rose-500' : 'from-blue-500 to-indigo-500'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TRAFFIC DEMOGRAPHICS & POPULAR KEYWORD LOOKUPS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/[0.01] border-white/5' : 'bg-white border-gray-100 shadow-sm'}`}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Traffic Demographics (By Country)</h3>
              <div className="space-y-3 font-mono text-xs">
                {stats.countryStats.map((c) => (
                  <div key={c.code} className="flex justify-between items-center border-b border-dashed border-current/10 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs">{c.code === 'US' ? '🇺🇸' : c.code === 'GB' ? '🇬🇧' : c.code === 'DE' ? '🇩🇪' : c.code === 'IN' ? '🇮🇳' : c.code === 'CA' ? '🇨🇦' : '🌐'}</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{c.country}</span>
                    </div>
                    <span>{c.count.toLocaleString()} extractions</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-6 rounded-2xl border ${isDark ? 'bg-white/[0.01] border-white/5' : 'bg-white border-gray-100 shadow-sm'}`}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Active Searches & Clipboard Pastes</h3>
              <div className="space-y-3 font-mono text-[11px] text-gray-500">
                {stats.searchKeywords.slice(0, 5).map((sk, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 rounded bg-current/5 border border-current/5">
                    <span className="line-clamp-1 truncate select-all font-light max-w-[250px]">{sk.keyword}</span>
                    <span className="shrink-0 text-[10px] font-bold text-blue-500 bg-blue-500/10 px-1.5 py-0.5 rounded">
                      {sk.count} hits
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB: SETTINGS */}
      {/* ========================================================= */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className={`p-6 rounded-2xl border ${
          isDark ? 'bg-white/[0.01] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-700'
        } shadow-sm space-y-6`}>
          <div className="flex items-center gap-2 border-b border-current/5 pb-4">
            <Sliders className="h-5 w-5 text-blue-500" />
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Platform Configurations</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2">Meta Title Name</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={e => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full px-4 py-3 text-sm rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-300 dark:border-white/10"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2">Slogan Text</label>
              <input
                type="text"
                value={settings.siteSlogan}
                onChange={e => setSettings({ ...settings, siteSlogan: e.target.value })}
                className="w-full px-4 py-3 text-sm rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-300 dark:border-white/10"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-2">Index Meta Description</label>
            <textarea
              rows={3}
              value={settings.siteDescription}
              onChange={e => setSettings({ ...settings, siteDescription: e.target.value })}
              className="w-full px-4 py-3 text-sm rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-300 dark:border-white/10"
            />
          </div>

          <div className="border-t border-current/5 pt-6 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider">Crawler Node Constraints</h4>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-900 dark:text-white">Support Pinterest Media Scrapes</p>
                <p className="text-[10px] text-gray-500">Allow extraction of high-resolution graphic items.</p>
              </div>
              <input
                type="checkbox"
                checked={settings.allowPinterest}
                onChange={e => setSettings({ ...settings, allowPinterest: e.target.checked })}
                className="h-4.5 w-4.5 accent-blue-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-900 dark:text-white">Support Vimeo Cinema Scrapes</p>
                <p className="text-[10px] text-gray-500">Enable Vimeo player resolution extractions.</p>
              </div>
              <input
                type="checkbox"
                checked={settings.allowVimeo}
                onChange={e => setSettings({ ...settings, allowVimeo: e.target.checked })}
                className="h-4.5 w-4.5 accent-blue-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-900 dark:text-white">Automated Clipboard Scanning</p>
                <p className="text-[10px] text-gray-500">Detect platform URLs from system paste decks instantly on hover.</p>
              </div>
              <input
                type="checkbox"
                checked={settings.enableAutoClipboard}
                onChange={e => setSettings({ ...settings, enableAutoClipboard: e.target.checked })}
                className="h-4.5 w-4.5 accent-blue-600 rounded cursor-pointer"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-blue-600/10 active:scale-95 cursor-pointer"
          >
            {settingsSaved ? (
              <>
                <Check className="h-4 w-4 text-white" /> Settings Updated
              </>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save Configurations
              </>
            )}
          </button>
        </form>
      )}

      {/* ========================================================= */}
      {/* TAB: BLOG MANAGER */}
      {/* ========================================================= */}
      {activeTab === 'blog' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create Blog Form */}
          <form onSubmit={handleCreatePost} className={`lg:col-span-2 p-6 rounded-2xl border ${
            isDark ? 'bg-white/[0.01] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-700'
          } shadow-sm space-y-4`}>
            <div className="flex items-center gap-2 border-b border-current/5 pb-3">
              <Newspaper className="h-5 w-5 text-blue-500" />
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Draft Professional Article</h3>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Article Title</label>
              <input
                type="text"
                required
                value={newPost.title}
                onChange={e => setNewPost({ ...newPost, title: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border bg-transparent focus:ring-2 focus:ring-blue-500 border-gray-300 dark:border-white/10"
                placeholder="How to extract audio tracks on mobile devices..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Excerpt Summary</label>
              <input
                type="text"
                required
                value={newPost.excerpt}
                onChange={e => setNewPost({ ...newPost, excerpt: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border bg-transparent focus:ring-2 focus:ring-blue-500 border-gray-300 dark:border-white/10"
                placeholder="A concise, SEO-friendly meta description summary..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Content Body (supports MD paragraphs)</label>
              <textarea
                required
                rows={6}
                value={newPost.content}
                onChange={e => setNewPost({ ...newPost, content: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border bg-transparent font-sans focus:ring-2 focus:ring-blue-500 border-gray-300 dark:border-white/10"
                placeholder="## Markdown Heading 2&#10;Write rich paragraphs here. Supports list bullets or basic table displays."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Category</label>
                <select
                  value={newPost.category}
                  onChange={e => setNewPost({ ...newPost, category: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border bg-transparent dark:bg-brand-dark-card border-gray-300 dark:border-white/10"
                >
                  <option value="Guides">Guides</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Tips">Tips</option>
                  <option value="Legal">Legal</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Tags (Comma Separated)</label>
                <input
                  type="text"
                  value={newPost.tags}
                  onChange={e => setNewPost({ ...newPost, tags: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border bg-transparent border-gray-300 dark:border-white/10"
                  placeholder="TikTok, MP3, iOS"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer"
            >
              {postSuccess ? (
                <>
                  <Check className="h-4 w-4" /> Article Published Successfully
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" /> Publish SEO Article
                </>
              )}
            </button>
          </form>

          {/* Active Blog list sidebar */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider opacity-60">Published Articles ({blogPosts.length})</h4>
            <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1">
              {blogPosts.map(post => (
                <div key={post.id} className="p-3 rounded-xl border border-current/5 bg-current/5 flex justify-between items-start gap-4">
                  <div className="truncate">
                    <p className="text-xs font-bold truncate text-gray-900 dark:text-white">{post.title}</p>
                    <span className="text-[9px] font-mono opacity-50 px-1 rounded bg-current/10">{post.category}</span>
                  </div>
                  <button
                    onClick={() => onDeleteBlogPost(post.id)}
                    className="p-1 rounded bg-red-500/10 text-red-500 hover:bg-red-500/20 shrink-0 transition-colors cursor-pointer"
                    aria-label="Delete article"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB: FAQ MANAGER */}
      {/* ========================================================= */}
      {activeTab === 'faq' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add FAQ form */}
          <form onSubmit={handleCreateFaq} className={`lg:col-span-2 p-6 rounded-2xl border ${
            isDark ? 'bg-white/[0.01] border-white/5 text-gray-300' : 'bg-white border-gray-100 text-gray-700'
          } shadow-sm space-y-4`}>
            <div className="flex items-center gap-2 border-b border-current/5 pb-3">
              <HelpCircle className="h-5 w-5 text-blue-500" />
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Formulate FAQ Accordion Item</h3>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Frequently Asked Question</label>
              <input
                type="text"
                required
                value={newFaq.question}
                onChange={e => setNewFaq({ ...newFaq, question: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border bg-transparent focus:ring-2 focus:ring-blue-500 border-gray-300 dark:border-white/10"
                placeholder="Can I convert long playlists to zip files?"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Explanatory Answer</label>
              <textarea
                required
                rows={4}
                value={newFaq.answer}
                onChange={e => setNewFaq({ ...newFaq, answer: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border bg-transparent focus:ring-2 focus:ring-blue-500 border-gray-300 dark:border-white/10"
                placeholder="Yes, our backend utilizes automated chunking streams to pack files..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Category Folder</label>
              <select
                value={newFaq.category}
                onChange={e => setNewFaq({ ...newFaq, category: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border bg-transparent dark:bg-brand-dark-card border-gray-300 dark:border-white/10"
              >
                <option value="Compatibility">Compatibility</option>
                <option value="Pricing">Pricing</option>
                <option value="Technical">Technical</option>
                <option value="Mobile">Mobile</option>
                <option value="Legal">Legal</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer"
            >
              {faqSuccess ? (
                <>
                  <Check className="h-4 w-4" /> FAQ Catalogued Successfully
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" /> Catalogue FAQ Item
                </>
              )}
            </button>
          </form>

          {/* FAQ List sidebar */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider opacity-60">Accordion Catalogue ({faqs.length})</h4>
            <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1">
              {faqs.map(faq => (
                <div key={faq.id} className="p-3 rounded-xl border border-current/5 bg-current/5 flex justify-between items-start gap-4">
                  <div className="truncate">
                    <p className="text-xs font-bold truncate text-gray-900 dark:text-white">{faq.question}</p>
                    <span className="text-[9px] font-mono opacity-50">{faq.category}</span>
                  </div>
                  <button
                    onClick={() => onDeleteFaq(faq.id)}
                    className="p-1 rounded bg-red-500/10 text-red-500 hover:bg-red-500/20 shrink-0 transition-colors cursor-pointer"
                    aria-label="Delete FAQ"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
