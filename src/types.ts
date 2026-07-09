/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PlatformType = 'youtube' | 'tiktok' | 'instagram' | 'twitter' | 'pinterest' | 'facebook' | 'vimeo' | 'unknown';

export interface DownloadFormat {
  id: string;
  quality: string; // e.g. "1080p Ultra HD", "720p HD", "320kbps MP3"
  resolution: string; // e.g. "1920x1080", "1280x720", "Audio"
  ext: string; // e.g. "mp4", "mp3"
  sizeBytes: number;
  sizeStr: string; // e.g. "45.2 MB"
  url: string; // direct download proxy link
  type: 'video' | 'audio';
  fps?: number;
  hasAudio: boolean;
}

export interface MediaMetadata {
  title: string;
  author: string;
  authorUrl?: string;
  duration: string; // e.g. "3:45"
  thumbnail: string;
  platform: PlatformType;
  originalUrl: string;
  formats: DownloadFormat[];
  description?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  date: string;
  views: number;
  readTime: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface PlatformStat {
  platform: PlatformType;
  count: number;
  percentage: number;
}

export interface FormatStat {
  format: string; // e.g. "MP4 (1080p)", "MP3 (320kbps)"
  count: number;
}

export interface MonthlyDownloadStat {
  date: string; // e.g. "July 1", "July 2"
  downloads: number;
  visitors: number;
}

export interface CountryStat {
  country: string;
  code: string;
  count: number;
}

export interface DeviceStat {
  device: string; // e.g. "Mobile", "Desktop", "Tablet"
  count: number;
}

export interface SearchKeyword {
  keyword: string;
  count: number;
}

export interface AnalyticsStats {
  totalDownloads: number;
  totalVisitors: number;
  downloadsOverTime: MonthlyDownloadStat[];
  platformStats: PlatformStat[];
  formatStats: FormatStat[];
  countryStats: CountryStat[];
  deviceStats: DeviceStat[];
  searchKeywords: SearchKeyword[];
}

export interface AdPlaceholder {
  id: string;
  name: string;
  type: 'top' | 'sidebar' | 'inline' | 'sticky-mobile' | 'footer';
  size: string; // e.g. "728x90", "300x250"
  enabled: boolean;
  codeSnippet?: string;
}
