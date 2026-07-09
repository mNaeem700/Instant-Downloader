/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Download, Sparkles, Youtube, Instagram, Twitter, Music, HelpCircle, Check, Loader2,
  Bookmark, History, AlertTriangle, RefreshCw, Eye, ExternalLink, ArrowRight, BookOpen, Trash
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DownloaderForm from './components/DownloaderForm';
import MediaPreview from './components/MediaPreview';
import Features from './components/Features';
import FaqSection from './components/FaqSection';
import BlogSection from './components/BlogSection';
import AdminDashboard from './components/AdminDashboard';
import MonetizationAd from './components/MonetizationAd';
import {
  AboutPage, PrivacyPolicyPage, TermsPage, DmcaPage, ContactPage,
  NotFoundPage, ServerErrorPage, OfflinePage, PwaInstallPrompt
} from './components/PageLayouts';
import { MediaMetadata, BlogPost, FaqItem, PlatformType } from './types';

export default function App() {
  // Theme state (Dark theme by default)
  const [theme, setTheme] = React.useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('app-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  // Section router
  const [activeSection, setActiveSection] = React.useState<
    'downloader' | 'blog' | 'faq' | 'features' | 'admin' | 'about' | 'privacy' | 'terms' | 'dmca' | 'contact'
  >('downloader');

  // Parser core states
  const [url, setUrl] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [metadata, setMetadata] = React.useState<MediaMetadata | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  // In-memory synced states (blog and faqs)
  const [blogPosts, setBlogPosts] = React.useState<BlogPost[]>([]);
  const [faqs, setFaqs] = React.useState<FaqItem[]>([]);

  // Local storage lists
  const [recentHistory, setRecentHistory] = React.useState<any[]>(() => {
    const data = localStorage.getItem('download-history');
    return data ? JSON.parse(data) : [];
  });
  
  const [favorites, setFavorites] = React.useState<any[]>(() => {
    const data = localStorage.getItem('download-favorites');
    return data ? JSON.parse(data) : [];
  });

  // Fetch blogs & FAQs on mount
  React.useEffect(() => {
    const fetchCatalogues = async () => {
      try {
        const blogRes = await fetch('/api/blog');
        const blogsData = await blogRes.json();
        setBlogPosts(blogsData);

        const faqRes = await fetch('/api/faq');
        const faqsData = await faqRes.json();
        setFaqs(faqsData);
      } catch (e) {
        console.error('Error fetching blogs or FAQs:', e);
      }
    };
    fetchCatalogues();
  }, []);

  // Update DOM classes for light theme toggle
  React.useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  // Handle URL submit & parser node connection
  const handleUrlParse = async (targetUrl: string) => {
    setUrl(targetUrl);
    setIsLoading(true);
    setMetadata(null);
    setErrorMsg(null);
    setActiveSection('downloader');

    try {
      const res = await fetch('/api/download/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: targetUrl })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to establish cloud edge link');
      }

      const mediaData: MediaMetadata = await res.json();
      setMetadata(mediaData);
      
      // Save to recent history logs
      const historyItem = {
        title: mediaData.title,
        platform: mediaData.platform,
        originalUrl: mediaData.originalUrl,
        thumbnail: mediaData.thumbnail,
        duration: mediaData.duration,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      };

      setRecentHistory(prev => {
        const filtered = prev.filter(item => item.originalUrl !== mediaData.originalUrl);
        const updated = [historyItem, ...filtered].slice(0, 10);
        localStorage.setItem('download-history', JSON.stringify(updated));
        return updated;
      });

    } catch (err: any) {
      setErrorMsg(err.message || 'Media parser connection timed out. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle favorite downloads
  const handleToggleFavorite = (item: any) => {
    setFavorites(prev => {
      const isAlreadyFav = prev.some(f => f.originalUrl === item.originalUrl);
      let updated;
      if (isAlreadyFav) {
        updated = prev.filter(f => f.originalUrl !== item.originalUrl);
      } else {
        updated = [item, ...prev];
      }
      localStorage.setItem('download-favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // Clear single history item
  const handleClearHistoryItem = (originalUrl: string) => {
    setRecentHistory(prev => {
      const updated = prev.filter(item => item.originalUrl !== originalUrl);
      localStorage.setItem('download-history', JSON.stringify(updated));
      return updated;
    });
  };

  // Clean whole browser state
  const handleWipeLocalStorage = () => {
    localStorage.removeItem('download-history');
    localStorage.removeItem('download-favorites');
    setRecentHistory([]);
    setFavorites([]);
  };

  // Admin mutation callbacks
  const handleAddBlogPost = async (newPost: Partial<BlogPost>) => {
    try {
      const res = await fetch('/api/admin/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost)
      });
      if (res.ok) {
        const post = await res.json();
        setBlogPosts(prev => [post, ...prev]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteBlogPost = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/blog/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setBlogPosts(prev => prev.filter(p => p.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddFaq = async (newFaq: Partial<FaqItem>) => {
    try {
      const res = await fetch('/api/admin/faq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFaq)
      });
      if (res.ok) {
        const faq = await res.json();
        setFaqs(prev => [...prev, faq]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteFaq = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/faq/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setFaqs(prev => prev.filter(f => f.id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Render the currently selected tab/page view
  const renderActiveSection = () => {
    switch (activeSection) {
      case 'blog':
        return <BlogSection theme={theme} blogPosts={blogPosts} />;
      case 'faq':
        return <FaqSection theme={theme} faqs={faqs} />;
      case 'features':
        return (
          <Features
            theme={theme}
            totalParsed={recentHistory.length + 84520}
            onSelectPlatformFromFeatures={(p) => {
              // Populate prompt template based on selection
              const platformTemplates = {
                youtube: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                tiktok: 'https://www.tiktok.com/@creator/video/73210459382',
                instagram: 'https://www.instagram.com/reel/C120489502/',
                twitter: 'https://x.com/username/status/17495034502',
                pinterest: 'https://pinterest.com/pin/2849382502/',
                facebook: 'https://www.facebook.com/watch/?v=1859038592',
                vimeo: 'https://vimeo.com/74389204',
                unknown: ''
              };
              handleUrlParse(platformTemplates[p] || '');
            }}
          />
        );
      case 'admin':
        return (
          <AdminDashboard
            theme={theme}
            blogPosts={blogPosts}
            faqs={faqs}
            onAddBlogPost={handleAddBlogPost}
            onDeleteBlogPost={handleDeleteBlogPost}
            onAddFaq={handleAddFaq}
            onDeleteFaq={handleDeleteFaq}
          />
        );
      case 'about':
        return <AboutPage theme={theme} onNavigateHome={() => setActiveSection('downloader')} />;
      case 'privacy':
        return <PrivacyPolicyPage theme={theme} onNavigateHome={() => setActiveSection('downloader')} />;
      case 'terms':
        return <TermsPage theme={theme} onNavigateHome={() => setActiveSection('downloader')} />;
      case 'dmca':
        return <DmcaPage theme={theme} onNavigateHome={() => setActiveSection('downloader')} />;
      case 'contact':
        return <ContactPage theme={theme} onNavigateHome={() => setActiveSection('downloader')} />;
      case 'downloader':
      default:
        return (
          <div className="space-y-12">
            {/* CRAWLER CONTROLLER SECTION */}
            {!metadata ? (
              <DownloaderForm
                theme={theme}
                onSubmitUrl={handleUrlParse}
                isLoading={isLoading}
                initialUrl={url}
              />
            ) : (
              <MediaPreview
                theme={theme}
                metadata={metadata}
                onClear={() => {
                  setMetadata(null);
                  setUrl('');
                }}
              />
            )}

            {/* ERROR MSG NOTIFICATION */}
            {errorMsg && (
              <div className="max-w-xl mx-auto px-4">
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-start gap-3 text-left">
                  <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-red-500 uppercase tracking-wider">Node Extraction Failure</h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{errorMsg}</p>
                    <button
                      onClick={() => handleUrlParse(url)}
                      className="mt-3 px-3 py-1.5 rounded bg-indigo-600 text-white font-semibold text-[10px] uppercase tracking-wider flex items-center gap-1 hover:bg-indigo-500 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" /> Force Retry Node Connection
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SKELETON LOADER FOR SCRAPER */}
            {isLoading && (
              <div className="max-w-4xl mx-auto px-4 py-8">
                <div className={`rounded-3xl border p-6 space-y-6 ${theme === 'dark' ? 'bg-[#0c0c0e] border-white/10' : 'bg-white border-gray-100 shadow-xl'}`}>
                  <div className="flex flex-col md:flex-row gap-6 animate-pulse">
                    <div className="aspect-video md:aspect-square w-full md:w-48 bg-current/5 rounded-2xl shrink-0" />
                    <div className="flex-1 space-y-4 py-2">
                      <div className="h-4 bg-current/5 rounded w-1/3" />
                      <div className="h-8 bg-current/5 rounded w-3/4" />
                      <div className="h-16 bg-current/5 rounded w-full" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MAIN BROWSER HISTORY LOGS (Only visible on Downloader core tab when not previewing) */}
            {!metadata && !isLoading && (
              <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                
                {/* COLUMN: RECENT EXTRACTS */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center gap-1.5">
                    <History className="h-4 w-4 text-indigo-400" /> Recent searches ({recentHistory.length})
                  </h3>
                  
                  {recentHistory.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl border border-dashed border-current/10 opacity-50 text-zinc-500">
                      <p className="text-xs">No recent downloads found.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {recentHistory.map((item, idx) => (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-2xl border flex items-center justify-between gap-4 transition-all duration-300 hover:scale-[1.01] ${
                            theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-gray-100 shadow-sm'
                          }`}
                        >
                          <div className="flex items-center gap-3 truncate text-left">
                            <img
                              src={item.thumbnail}
                              alt=""
                              className="h-9 w-9 rounded-lg object-cover border border-current/10 shrink-0"
                            />
                            <div className="truncate">
                              <p className="text-xs font-bold truncate max-w-[150px] sm:max-w-xs text-gray-900 dark:text-white">{item.title}</p>
                              <span className="text-[9px] font-mono opacity-50 uppercase tracking-wider text-zinc-500">{item.platform} • {item.duration}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {/* Favorite toggle */}
                            <button
                              onClick={() => handleToggleFavorite(item)}
                              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                                favorites.some(f => f.originalUrl === item.originalUrl)
                                  ? 'text-amber-500 bg-amber-500/10'
                                  : 'text-zinc-500 hover:text-amber-500 hover:bg-current/5'
                              }`}
                              title="Pin to Favorites"
                            >
                              <Bookmark className="h-3.5 w-3.5" />
                            </button>
                            
                            {/* Action parse */}
                            <button
                              onClick={() => handleUrlParse(item.originalUrl)}
                              className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                            >
                              Open
                            </button>

                            {/* Trash single item */}
                            <button
                              onClick={() => handleClearHistoryItem(item.originalUrl)}
                              className="p-1 rounded text-red-500 hover:bg-red-500/10 transition-colors"
                              aria-label="Remove search"
                            >
                              <Trash className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* COLUMN: FAVORITE PINS */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center gap-1.5">
                    <Bookmark className="h-4 w-4 text-indigo-400" /> Saved Favorites ({favorites.length})
                  </h3>
                  
                  {favorites.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl border border-dashed border-current/10 opacity-50 text-zinc-500">
                      <p className="text-xs">No saved favorites yet.</p>
                      <p className="text-[10px] text-zinc-500 mt-1">Tap the bookmark badge on active searches to pin them here.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {favorites.map((item, idx) => (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-2xl border flex items-center justify-between gap-4 transition-all duration-300 hover:scale-[1.01] ${
                            theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-gray-100 shadow-sm'
                          }`}
                        >
                          <div className="flex items-center gap-3 truncate text-left">
                            <img
                              src={item.thumbnail}
                              alt=""
                              className="h-9 w-9 rounded-lg object-cover border border-current/10 shrink-0"
                            />
                            <div className="truncate">
                              <p className="text-xs font-bold truncate max-w-[150px] sm:max-w-xs text-gray-900 dark:text-white">{item.title}</p>
                              <span className="text-[9px] font-mono opacity-50 uppercase tracking-wider text-indigo-400">{item.platform.toUpperCase()} SAVED</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {/* Favorite remove */}
                            <button
                              onClick={() => handleToggleFavorite(item)}
                              className="p-1.5 rounded-lg text-indigo-400 bg-indigo-500/10 hover:text-red-500 transition-colors cursor-pointer"
                              title="Unpin favorite"
                            >
                              <Bookmark className="h-3.5 w-3.5 fill-current" />
                            </button>
                            
                            <button
                              onClick={() => handleUrlParse(item.originalUrl)}
                              className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                            >
                              Parse
                            </button>
                          </div>
                        </div>
                      ))}
                      
                      <button
                        onClick={handleWipeLocalStorage}
                        className="w-full py-2 text-center text-[10px] font-mono text-red-400 hover:underline hover:text-red-300 cursor-pointer"
                      >
                        Wipe All Client Histories & Favorites
                      </button>
                    </div>
                  )}
                </div>

              </div>
            )}
            
            {/* PWA UTILITY BOX */}
            {!metadata && !isLoading && <PwaInstallPrompt />}
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${
      theme === 'dark' ? 'premium-glow-bg text-zinc-300' : 'premium-glow-bg-light text-gray-700'
    }`}>
      
      {/* GLOBAL NAVBAR */}
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
        activeSection={activeSection}
        onChangeSection={(section) => {
          setActiveSection(section);
          // Auto clear preview block if switching sections
          if (section !== 'downloader') {
            setMetadata(null);
            setErrorMsg(null);
          }
        }}
      />

      {/* TOP SPONSORED BANNER PLACEMENT */}
      <div className="px-4">
        <MonetizationAd type="top" theme={theme} />
      </div>

      {/* PRIMARY CENTRAL STAGE VIEWS */}
      <main className="flex-1 w-full pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {renderActiveSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER SPONSORED BANNER */}
      <div className="px-4">
        <MonetizationAd type="footer" theme={theme} />
      </div>

      {/* CORE FOOTER NAVIGATION */}
      <Footer
        theme={theme}
        onChangeSection={(section) => {
          onChangeSectionWithScroll(section);
        }}
      />
    </div>
  );

  // Helper helper to handle scroll-to-top on section change
  function onChangeSectionWithScroll(section: any) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection(section);
    if (section !== 'downloader') {
      setMetadata(null);
      setErrorMsg(null);
    }
  }
}
