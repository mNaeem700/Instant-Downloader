/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelpCircle, ChevronDown, Search, ArrowRight, BookOpen } from 'lucide-react';
import { FaqItem } from '../types';

interface FaqSectionProps {
  theme: 'dark' | 'light';
  faqs: FaqItem[];
}

export default function FaqSection({ theme, faqs }: FaqSectionProps) {
  const isDark = theme === 'dark';
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [openId, setOpenId] = React.useState<string | null>('f1'); // Seed open first FAQ by default

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const categories = ['All', ...Array.from(new Set(faqs.map(item => item.category)))];

  // Filter FAQ items
  const filteredFaqs = faqs.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/15 flex items-center gap-1 w-max mx-auto">
          <HelpCircle className="h-3 w-3" /> FAQ Hub
        </span>
        <h2 className="text-3xl font-display font-bold mt-3 tracking-tight text-gray-900 dark:text-white">
          Frequently Answered
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          Everything you need to know about our video converter, watermark removal, and mobile formats support.
        </p>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="flex flex-col md:flex-row gap-4 items-center mb-8">
        <div className="relative w-full md:flex-1">
          <span className="absolute left-4 top-3.5 text-gray-400">
            <Search className="h-4.5 w-4.5" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border-gray-300 dark:border-white/10 dark:focus:border-blue-500"
            placeholder="Search FAQs (e.g. iPhone, free, quality)..."
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none shrink-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-transparent border-gray-300 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ACCORDION ACCENT PANEL */}
      {filteredFaqs.length === 0 ? (
        <div className="text-center py-12 rounded-2xl border border-dashed border-current/10">
          <BookOpen className="h-8 w-8 mx-auto text-gray-400 mb-3" />
          <p className="text-sm font-semibold text-gray-900 dark:text-white">No Matching Answers</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Try tweaking your search phrase or resetting filters.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? isDark 
                      ? 'bg-white/[0.02] border-blue-500/30' 
                      : 'bg-blue-50/20 border-blue-200 shadow-sm'
                    : isDark
                      ? 'bg-white/[0.01] border-white/5 hover:bg-white/[0.02] hover:border-white/10'
                      : 'bg-white border-gray-100 shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full text-left px-6 py-4.5 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <span className={`text-sm md:text-base font-bold transition-colors ${
                    isOpen ? 'text-blue-500' : 'text-gray-900 dark:text-white'
                  }`}>
                    {faq.question}
                  </span>
                  <span className={`h-6 w-6 rounded-lg bg-current/5 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-blue-500' : 'opacity-60'
                  }`}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                
                <div className={`transition-all duration-300 overflow-hidden ${
                  isOpen ? 'max-h-[300px] border-t border-current/5' : 'max-h-0'
                }`}>
                  <p className="px-6 py-5 text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
