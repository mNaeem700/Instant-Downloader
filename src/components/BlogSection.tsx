/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Newspaper, ArrowLeft, Clock, Eye, Calendar, User, Search, Hash, ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogSectionProps {
  theme: 'dark' | 'light';
  blogPosts: BlogPost[];
}

export default function BlogSection({ theme, blogPosts }: BlogSectionProps) {
  const isDark = theme === 'dark';
  const [selectedPost, setSelectedPost] = React.useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [selectedTag, setSelectedTag] = React.useState<string | null>(null);

  const categories = ['All', ...Array.from(new Set(blogPosts.map(p => p.category)))];

  // Filter posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    return matchesSearch && matchesCategory && matchesTag;
  });

  const featuredPost = blogPosts.find(p => p.featured) || blogPosts[0];

  // Handler for reading a post
  const handleReadPost = (post: BlogPost) => {
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedPost(post);
  };

  if (selectedPost) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
        <button
          onClick={() => setSelectedPost(null)}
          className="flex items-center gap-2 text-sm font-medium mb-8 text-blue-500 hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blog List
        </button>

        {/* Full Article Layout */}
        <article className="space-y-6">
          <div className="space-y-3">
            <div className="flex gap-2">
              <span className="px-2.5 py-1 text-[10px] font-bold rounded bg-blue-500/10 text-blue-500 uppercase tracking-wider">
                {selectedPost.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
              {selectedPost.title}
            </h1>
            <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 font-light leading-relaxed">
              {selectedPost.excerpt}
            </p>
          </div>

          {/* Author metadata */}
          <div className="flex flex-wrap items-center justify-between border-y border-current/5 py-4 gap-4">
            <div className="flex items-center gap-3">
              <img
                src={selectedPost.author.avatar}
                alt={selectedPost.author.name}
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full object-cover border border-current/10"
              />
              <div>
                <p className="text-xs font-bold text-gray-900 dark:text-white">{selectedPost.author.name}</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">{selectedPost.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 font-mono">
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {selectedPost.date}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {selectedPost.readTime}</span>
              <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {selectedPost.views + 1} views</span>
            </div>
          </div>

          {/* Cover image */}
          <div className="rounded-2xl overflow-hidden aspect-video border border-current/5">
            <img
              src={selectedPost.coverImage}
              alt={selectedPost.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article markdown content */}
          <div className={`prose prose-invert max-w-none text-sm md:text-base leading-relaxed space-y-4 font-light ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            {selectedPost.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('## ')) {
                return <h2 key={idx} className="text-xl md:text-2xl font-display font-bold text-gray-900 dark:text-white pt-4">{paragraph.substring(3)}</h2>;
              }
              if (paragraph.startsWith('### ')) {
                return <h3 key={idx} className="text-lg font-display font-bold text-gray-900 dark:text-white pt-2">{paragraph.substring(4)}</h3>;
              }
              if (paragraph.startsWith('#### ')) {
                return <h4 key={idx} className="text-base font-bold text-gray-900 dark:text-white pt-2">{paragraph.substring(5)}</h4>;
              }
              if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
                return (
                  <ul key={idx} className="list-disc pl-6 space-y-1.5 py-1">
                    {paragraph.split('\n').map((li, liIdx) => (
                      <li key={liIdx}>{li.substring(2)}</li>
                    ))}
                  </ul>
                );
              }
              if (paragraph.startsWith('|')) {
                // simple markdown table parser
                const rows = paragraph.split('\n');
                return (
                  <div key={idx} className="overflow-x-auto my-4 border border-current/10 rounded-xl">
                    <table className="min-w-full font-mono text-[11px] md:text-xs">
                      <tbody>
                        {rows.map((row, rowIdx) => {
                          const cells = row.split('|').filter(c => c.trim() !== '');
                          const isHeader = rowIdx === 0;
                          const isDivider = row.includes(':---');
                          if (isDivider) return null;
                          return (
                            <tr key={rowIdx} className={isHeader ? 'bg-current/5 font-semibold' : 'border-t border-current/5'}>
                              {cells.map((cell, cellIdx) => (
                                <td key={cellIdx} className="px-4 py-2">{cell.trim()}</td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              }
              return <p key={idx} className="whitespace-pre-line">{paragraph}</p>;
            })}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 border-t border-current/5 pt-6">
            {selectedPost.tags.map(tag => (
              <span key={tag} className="flex items-center gap-0.5 px-2 py-0.5 rounded-lg border border-current/10 text-xs text-gray-500 dark:text-gray-400 font-mono">
                <Hash className="h-3 w-3" /> {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 space-y-16">
      {/* BLOG HEADER */}
      <div className="text-center max-w-xl mx-auto">
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/15 flex items-center gap-1 w-max mx-auto">
          <Newspaper className="h-3 w-3" /> Blog & Guides
        </span>
        <h2 className="text-3xl font-display font-bold mt-3 tracking-tight text-gray-900 dark:text-white">
          Platform Resources
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          Read detailed walkthroughs on saving offline media, stripping mobile watermarks, and evaluating creative fair-use copyright rules.
        </p>
      </div>

      {/* SEARCH AND CATEGORY NAVIGATION */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-current/5 pb-8">
        <div className="relative w-full md:max-w-md">
          <span className="absolute left-4 top-3 text-gray-400">
            <Search className="h-4.5 w-4.5" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 text-xs rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border-gray-300 dark:border-white/10 dark:focus:border-blue-500"
            placeholder="Search guides, tips, watermarks..."
          />
        </div>

        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setSelectedTag(null);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border shrink-0 transition-all ${
                selectedCategory === cat && !selectedTag
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-transparent border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FEATURED POST ROW (Only visible if no specific tag filters are active and search is empty) */}
      {!searchQuery && selectedCategory === 'All' && !selectedTag && featuredPost && (
        <div
          onClick={() => handleReadPost(featuredPost)}
          className={`rounded-2xl border overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-6 p-6 transition-all duration-300 hover:scale-[1.01] cursor-pointer group ${
            isDark 
              ? 'bg-white/[0.01] border-white/5 hover:border-white/10' 
              : 'bg-white border-gray-100 shadow-md hover:shadow-xl'
          }`}
        >
          <div className="rounded-xl overflow-hidden aspect-video md:aspect-auto md:h-full border border-current/5">
            <img
              src={featuredPost.coverImage}
              alt={featuredPost.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col justify-between py-2 space-y-4">
            <div className="space-y-2">
              <div className="flex gap-2 items-center">
                <span className="px-2 py-0.5 text-[9px] font-bold rounded bg-blue-500/10 text-blue-500 uppercase tracking-wider">
                  Featured
                </span>
                <span className="text-[10px] text-gray-400 font-mono">{featuredPost.date}</span>
              </div>
              <h3 className="text-xl md:text-3xl font-display font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors line-clamp-2">
                {featuredPost.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-light leading-relaxed line-clamp-3">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="flex justify-between items-center border-t border-current/5 pt-4">
              <div className="flex items-center gap-2">
                <img
                  src={featuredPost.author.avatar}
                  alt={featuredPost.author.name}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-full object-cover border border-current/10"
                />
                <div>
                  <p className="text-[10px] font-bold text-gray-900 dark:text-white">{featuredPost.author.name}</p>
                  <p className="text-[9px] text-gray-500">{featuredPost.author.role}</p>
                </div>
              </div>
              
              <span className="text-xs font-semibold text-blue-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                Read Article <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ARTICLES GRID */}
      <div>
        {selectedTag && (
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xs text-gray-500">Active Tag Filter:</span>
            <span className="flex items-center gap-0.5 px-2.5 py-0.5 rounded bg-blue-500/10 text-xs font-mono text-blue-500">
              <Hash className="h-3 w-3" /> {selectedTag}
            </span>
            <button
              onClick={() => setSelectedTag(null)}
              className="text-xs text-red-500 hover:underline cursor-pointer ml-1"
            >
              Clear filter
            </button>
          </div>
        )}

        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 rounded-2xl border border-dashed border-current/10">
            <Newspaper className="h-8 w-8 mx-auto text-gray-400 mb-3" />
            <p className="text-sm font-semibold text-gray-900 dark:text-white">No Guides Found</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Try resetting category tags or search filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => handleReadPost(post)}
                className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] cursor-pointer group ${
                  isDark
                    ? 'bg-white/[0.01] border-white/5 hover:border-white/10'
                    : 'bg-white border-gray-100 shadow-sm hover:shadow-lg'
                }`}
              >
                <div className="aspect-video overflow-hidden border-b border-current/5 relative">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] font-bold rounded bg-black/60 text-white uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] text-gray-400 font-mono">{post.date}</span>
                    <h4 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-light leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex justify-between items-center border-t border-current/5 pt-3">
                    <span className="text-[10px] text-gray-400 font-mono flex items-center gap-0.5">
                      <Clock className="h-3 w-3" /> {post.readTime}
                    </span>
                    <span className="text-xs font-semibold text-blue-500 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
