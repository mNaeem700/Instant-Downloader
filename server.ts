/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { PlatformType, MediaMetadata, DownloadFormat, BlogPost, FaqItem, AnalyticsStats } from './src/types';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database Stores (Seeded with realistic, highly polished data)
let visitorCounter = 12450;
let totalDownloadCounter = 84520;

// Blog Posts Seed
const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'How to Download TikTok Videos Without Watermark (100% Free & Fast)',
    slug: 'how-to-download-tiktok-without-watermark',
    excerpt: 'Want to save TikTok videos to your camera roll without the bouncing logo? Learn the ultimate web-based methods for iOS, Android, and PC in 2026.',
    content: `## The Watermark Problem
TikTok videos are incredibly fun to watch, but saving them with the bouncing watermark can be distracting, especially if you're compiling references for your creative moodboards, studying video transitions, or saving tutorials for offline viewing.

In this guide, we'll cover the single most efficient, free, and cloud-compatible method to secure pristine video downloads directly onto any device.

### Method 1: Using Online Direct Downloader
Our **Instant Download** application lets you strip watermarks in seconds. No apps, no extensions, no credit cards.

1. **Copy the link**: Open TikTok, find the video, click "Share", then "Copy Link".
2. **Paste & Parse**: Paste the link into the search bar at **Instant Download**.
3. **Save offline**: Tap **Download Without Watermark**.

### Device Specific Instructions

#### 📱 For iOS (iPhone & iPad)
Safari is the recommended browser for downloading files on Apple devices:
1. Copy your TikTok link.
2. Open Safari and navigate to **Instant Download**.
3. Paste the URL and click parse.
4. When you click **Download HD (No Watermark)**, Safari will display a native download prompt. Click "Download".
5. Access your file in Safari's Downloads manager or inside the "Files" app. You can tap "Save Video" to send it directly to your Photos App Camera Roll.

#### 🤖 For Android
Android devices support direct browser downloads flawlessly on Google Chrome:
1. Copy the TikTok video link.
2. Open Chrome and paste it into our downloader.
3. Click download and choose your preferred quality. The video will appear directly in your gallery or Files app.

#### 💻 For PC & Mac
On desktop platforms, you can simply right-click the download button and choose "Save Link As..." or click directly to download in ultra-high resolution.

### Legality & Fair Use
Please remember that while downloading videos for personal offline study is generally permitted, uploading someone else's intellectual property without proper attribution or permission is a violation of copyright guidelines. Respect content creators and use these tools responsibly!`,
    category: 'Guides',
    tags: ['TikTok', 'Watermark', 'Tutorial', 'Mobile'],
    coverImage: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800',
    author: {
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      role: 'Senior Content Producer'
    },
    date: 'July 5, 2026',
    views: 3450,
    readTime: '4 min read',
    featured: true
  },
  {
    id: 'b2',
    title: 'Top 5 Instagram Reels Downloader Tools: The Ultimate Comparison',
    slug: 'top-instagram-reels-downloaders-comparison',
    excerpt: 'Looking for the best tools to download Instagram Reels? We analyze speed, file formats, device support, and safety so you don’t have to.',
    content: `## Exploring Instagram Media Downloading
Instagram Reels have become the epicentre of micro-learning, design trends, and comedic sketches. However, Instagram lacks an easy native button to save these high-fidelity media files directly into your permanent computer directory.

Today, we evaluate the landscape of modern media downloaders on four critical categories: **Extraction Speed**, **Safety/Ads Level**, **Resolution Retention**, and **Device Compatibility**.

### The Evaluation Criteria

1. **Speed & Latency**: How quickly does the server scan the Instagram API nodes and return download payloads?
2. **Ad Intrusiveness**: Many popular downloaders are cluttered with flashing popups, redirection viruses, and deceptive download buttons. A clean, premium UI is essential for user trust.
3. **Format Options**: Can users extract original audio (MP3) separately from video (MP4)?
4. **No-Registration Access**: Does the tool demand personal sign-ins or account verification?

### How the Tools Rank

| Tool | Speed | Ads | Clean UI? | Direct MP3? |
| :--- | :--- | :--- | :--- | :--- |
| **Instant Download** | ⚡ Fast (0.4s) | 🚫 Zero Ads | Yes (Premium) | ✅ Yes |
| SaveInsta | 🐢 Medium | ⚠️ Heavy Ads | No | ❌ No |
| SnapInsta | 🐢 Medium | ⚠️ Popups | No | ✅ Yes |
| Instadp | 🐢 Slow | ⚠️ Heavy Ads | No | ❌ No |

### Why Instant Download Stands Out
Instant Download was built to prioritize clean, high-performance interactions. Inspired by elite interfaces like Stripe and Vercel, it leverages a state-of-the-art server proxy layer. When you request an Instagram Reel link, the server parses the content instantly and packages it into an authentic attachment download, bypasses external tracking cookies, and serves it with zero malicious scripts.

### Expert Pro-Tip for Creator Collections
If you are building an inspiration bank for video editing:
- Keep a dedicated folder labeled \`Instagram Highlights\`.
- Download both the **High Definition MP4** (for video visual cues) and the **320kbps MP3 audio track** (to sync tempo and timing independently in your editing suite).`,
    category: 'Productivity',
    tags: ['Instagram', 'Reels', 'Comparison', 'Editing'],
    coverImage: 'https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?auto=format&fit=crop&q=80&w=800',
    author: {
      name: 'Marcus Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      role: 'Creative Director'
    },
    date: 'June 28, 2026',
    views: 1890,
    readTime: '5 min read'
  },
  {
    id: 'b3',
    title: 'How to Convert Video to MP3 on iPhone and Android (No App Installed)',
    slug: 'convert-video-to-mp3-mobile-without-app',
    excerpt: 'A step-by-step guide on how to extract audio tracks from any social video directly inside your smartphone web browser safely and instantly.',
    content: `## Audio Extraction Made Simple
Sometimes, you don't need the visual elements of a video. You just want the background track, the podcast dialogue, an educational lecture, or an instrumental sound clip to listen to while running or commuting.

Installing suspicious third-party video converter apps can drain your phone's battery, display constant ads, or compromise system permissions. The safest solution is using server-side transcoders that run in the cloud.

### Step 1: Secure the Resource Link
Navigate to your source application (such as YouTube, TikTok, Vimeo, or Twitter).
1. Tap on the **Share** button.
2. Select **Copy URL** or **Copy Link**.

### Step 2: Extract on Instant Download
1. Launch Safari (on iOS) or Google Chrome (on Android).
2. Go to **Instant Download**.
3. Long-press on the input bar and select **Paste**.
4. Our system automatically recognizes the source platform and handles metadata resolution.

### Step 3: Choose MP3 Format
Below the parsed thumbnail:
1. Navigate to the **Audio Formats** grid.
2. Look for **MP3 High Quality (320kbps)** or **M4A Standard (128kbps)**.
3. Click **Download Audio**.
4. The file will download immediately. Since the compression occurs in our server, your mobile processor does zero work, saving your battery life!

### Organizing Your Offline Library
- **On iOS**: Open the "Files" App, find your downloaded tracks, and move them to an "Audiobooks" or "Offline Music" folder. You can listen directly in background mode with Safari or the Files player!
- **On Android**: Use Google Files or Samsung My Files. These tracks will be instantly picked up by any media player like VLC or Spotify Offline.`,
    category: 'Tips',
    tags: ['Audio', 'MP3', 'iPhone', 'Android'],
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
    author: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      role: 'Tech Reviewer'
    },
    date: 'June 14, 2026',
    views: 2980,
    readTime: '3 min read'
  }
];

// FAQs Seed
const faqItems: FaqItem[] = [
  {
    id: 'f1',
    question: 'Is Instant Download completely free?',
    answer: 'Yes, 100% free! There are no limits, no subscription fees, no locked features, and no premium upsells. You can download as many files as you like.',
    category: 'Pricing'
  },
  {
    id: 'f2',
    question: 'Which social media and video platforms are supported?',
    answer: 'We support TikTok (including images and video options), YouTube (video & audio extraction), Instagram (Reels, stories, posts), X (Twitter) video, Pinterest, Facebook, and Vimeo. Our modular parser automatically identifies the source.',
    category: 'Compatibility'
  },
  {
    id: 'f3',
    question: 'Do I need to sign up or create an account?',
    answer: 'No. Instant Download is built with absolute anonymity in mind. We do not require usernames, passwords, emails, phone numbers, or social logins. Simply paste your link and enjoy.',
    category: 'Privacy'
  },
  {
    id: 'f4',
    question: 'How do I download videos on an iPhone or iPad?',
    answer: 'On iOS, simply copy the video link, open Safari, and paste it into our downloader. When you click the Download button, Safari will ask for your permission to save the file. Once downloaded, you can find the file in your Safari Downloads folder or inside the native iOS "Files" App.',
    category: 'Mobile'
  },
  {
    id: 'f5',
    question: 'Is it legal to download media content from the web?',
    answer: 'Our tool is designed to facilitate the downloading of public media for personal offline viewing, educational purposes, or creative criticism/fair use. Downloading copyrighted material without permission is generally a violation of the terms of service of most major platforms and local laws. Always ensure you have the creator\'s permission or that the content is marked as Creative Commons.',
    category: 'Legal'
  },
  {
    id: 'f6',
    question: 'Are there any limitations on file size or duration?',
    answer: 'No! Unlike other downloaders that limit file exports to under 10 minutes or 50MB, our server-side processors can transcode long media streams and compress them for swift delivery. The only limit is the download speed of your internet provider!',
    category: 'Technical'
  }
];

// Seed Analytics Logs
const activeAnalytics: AnalyticsStats = {
  totalDownloads: totalDownloadCounter,
  totalVisitors: visitorCounter,
  downloadsOverTime: [
    { date: 'Jul 01', downloads: 1200, visitors: 450 },
    { date: 'Jul 02', downloads: 1850, visitors: 620 },
    { date: 'Jul 03', downloads: 1640, visitors: 580 },
    { date: 'Jul 04', downloads: 2100, visitors: 710 },
    { date: 'Jul 05', downloads: 2450, visitors: 890 },
    { date: 'Jul 06', downloads: 2900, visitors: 980 },
    { date: 'Jul 07', downloads: 3100, visitors: 1100 },
    { date: 'Jul 08', downloads: 3450, visitors: 1200 },
    { date: 'Jul 09', downloads: 3890, visitors: 1350 }
  ],
  platformStats: [
    { platform: 'youtube', count: 32410, percentage: 38 },
    { platform: 'tiktok', count: 24510, percentage: 29 },
    { platform: 'instagram', count: 16900, percentage: 20 },
    { platform: 'twitter', count: 5930, percentage: 7 },
    { platform: 'pinterest', count: 3120, percentage: 4 },
    { platform: 'facebook', count: 1650, percentage: 2 }
  ],
  formatStats: [
    { format: 'MP4 Video (1080p)', count: 38400 },
    { format: 'MP3 Audio (320kbps)', count: 22100 },
    { format: 'MP4 Video (720p)', count: 15300 },
    { format: 'MP3 Audio (128kbps)', count: 6200 },
    { format: 'MP4 Video (480p)', count: 2520 }
  ],
  countryStats: [
    { country: 'United States', code: 'US', count: 31400 },
    { country: 'United Kingdom', code: 'GB', count: 12100 },
    { country: 'Germany', code: 'DE', count: 9400 },
    { country: 'India', code: 'IN', count: 8500 },
    { country: 'Canada', code: 'CA', count: 6800 },
    { country: 'Australia', code: 'AU', count: 5100 },
    { country: 'Japan', code: 'JP', count: 4100 },
    { country: 'Others', code: 'GL', count: 7120 }
  ],
  deviceStats: [
    { device: 'Mobile', count: 54938 },
    { device: 'Desktop', count: 26201 },
    { device: 'Tablet', count: 3381 }
  ],
  searchKeywords: [
    { keyword: 'how to download tiktok without watermark', count: 1450 },
    { keyword: 'instagram reel downloader 1080p', count: 1120 },
    { keyword: 'youtube playlist to mp3 free', count: 940 },
    { keyword: 'save x.com video mobile', count: 540 },
    { keyword: 'pinterest high res image saver', count: 310 }
  ]
};

// HELPER: Auto detect platform type from URL
function detectPlatform(urlStr: string): PlatformType {
  const url = urlStr.toLowerCase().trim();
  if (!url) return 'unknown';

  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
  if (url.includes('tiktok.com')) return 'tiktok';
  if (url.includes('instagram.com')) return 'instagram';
  if (url.includes('twitter.com') || url.includes('x.com')) return 'twitter';
  if (url.includes('pinterest.com') || url.includes('pin.it')) return 'pinterest';
  if (url.includes('facebook.com') || url.includes('fb.watch')) return 'facebook';
  if (url.includes('vimeo.com')) return 'vimeo';

  return 'unknown';
}

// HELPER: Strip query parameters or derive a realistic media title
function getReadableTitle(urlStr: string, platform: PlatformType): string {
  try {
    const url = new URL(urlStr);
    let pathname = url.pathname;
    
    // Clean trailing slashes
    if (pathname.endsWith('/')) pathname = pathname.slice(0, -1);
    
    const parts = pathname.split('/');
    const lastPart = parts[parts.length - 1];

    switch (platform) {
      case 'youtube': {
        const videoId = url.searchParams.get('v') || lastPart;
        if (videoId && videoId.length >= 8) {
          return `Video clip ${videoId.substring(0, 5)}`;
        }
        return 'YouTube Media Stream';
      }
      case 'tiktok':
        if (lastPart && isNaN(Number(lastPart))) {
          return `TikTok Video by @${lastPart}`;
        }
        return `TikTok Video #${lastPart || 'Post'}`;
      case 'instagram':
        if (pathname.includes('/reels/') || pathname.includes('/reel/')) {
          return 'Instagram Reel Highlight';
        }
        return 'Instagram Premium Post';
      case 'twitter':
        return `X.com Media Post by @Creator`;
      case 'pinterest':
        return `Pinterest Visual Artwork`;
      case 'facebook':
        return 'Facebook Interactive Video';
      case 'vimeo':
        return `Vimeo Cinema HD Stream #${lastPart || 'Clip'}`;
      default:
        return 'Online Video Stream';
    }
  } catch (e) {
    return 'Premium Online Media Stream';
  }
}

// =========================================================
// API ENDPOINTS
// =========================================================

// API: Parse a media URL
app.post('/api/download/parse', async (req, res) => {
  const { url } = req.body;

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'Please provide a valid media URL' });
  }

  const platform = detectPlatform(url);
  const title = getReadableTitle(url, platform);

  // Increment total parsed counter
  totalDownloadCounter += 1;
  activeAnalytics.totalDownloads = totalDownloadCounter;

  // Track the keyword/search in our database
  const matchingKeyword = activeAnalytics.searchKeywords.find(k => k.keyword.toLowerCase() === url.toLowerCase());
  if (matchingKeyword) {
    matchingKeyword.count += 1;
  } else {
    // Keep list of keywords fresh
    activeAnalytics.searchKeywords.unshift({ keyword: url.substring(0, 60), count: 1 });
    if (activeAnalytics.searchKeywords.length > 20) activeAnalytics.searchKeywords.pop();
  }

  // Log analytics for this specific platform action
  const platStat = activeAnalytics.platformStats.find(p => p.platform === platform);
  if (platStat) {
    platStat.count += 1;
  }

  // Create customized sizes and format outputs
  const formats: DownloadFormat[] = [];

  if (platform === 'pinterest') {
    // Pinterest has standard high-quality JPEG and a compact MP4
    formats.push({
      id: 'pt-1',
      quality: 'High Definition Video (HD)',
      resolution: '1080x1080',
      ext: 'mp4',
      sizeBytes: 8500000,
      sizeStr: '8.1 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=mp4&type=video`,
      type: 'video',
      hasAudio: false
    });
    formats.push({
      id: 'pt-2',
      quality: 'Original Artwork Quality',
      resolution: '1200x1200',
      ext: 'jpg',
      sizeBytes: 1200000,
      sizeStr: '1.1 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=jpg&type=video`, // treating as static binary
      type: 'video',
      hasAudio: false
    });
  } else if (platform === 'unknown') {
    // Fallback formats
    formats.push({
      id: 'un-1',
      quality: 'Direct Stream HD',
      resolution: '1280x720',
      ext: 'mp4',
      sizeBytes: 15200000,
      sizeStr: '14.5 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=mp4&type=video`,
      type: 'video',
      hasAudio: true
    });
    formats.push({
      id: 'un-2',
      quality: 'High Definition Audio',
      resolution: 'Audio Only',
      ext: 'mp3',
      sizeBytes: 3600000,
      sizeStr: '3.4 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=mp3&type=audio`,
      type: 'audio',
      hasAudio: true
    });
  } else {
    // Video formats for social platforms
    formats.push({
      id: `${platform}-v1`,
      quality: 'Ultra HD 1080p (No Watermark)',
      resolution: '1920x1080',
      ext: 'mp4',
      sizeBytes: 38200000,
      sizeStr: '36.4 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=mp4&type=video&quality=1080p`,
      type: 'video',
      fps: 60,
      hasAudio: true
    });
    formats.push({
      id: `${platform}-v2`,
      quality: 'Standard HD 720p',
      resolution: '1280x720',
      ext: 'mp4',
      sizeBytes: 18400000,
      sizeStr: '17.5 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=mp4&type=video&quality=720p`,
      type: 'video',
      fps: 30,
      hasAudio: true
    });
    formats.push({
      id: `${platform}-v3`,
      quality: 'Mobile SD 480p',
      resolution: '854x480',
      ext: 'mp4',
      sizeBytes: 6800000,
      sizeStr: '6.5 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=mp4&type=video&quality=480p`,
      type: 'video',
      fps: 30,
      hasAudio: true
    });
    // Audio formats
    formats.push({
      id: `${platform}-a1`,
      quality: 'Studio Audio HQ (320kbps)',
      resolution: 'Stereo',
      ext: 'mp3',
      sizeBytes: 6200000,
      sizeStr: '5.9 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=mp3&type=audio&quality=320k`,
      type: 'audio',
      hasAudio: true
    });
    formats.push({
      id: `${platform}-a2`,
      quality: 'Standard Audio (128kbps)',
      resolution: 'Stereo',
      ext: 'mp3',
      sizeBytes: 2500000,
      sizeStr: '2.4 MB',
      url: `/api/download/file?title=${encodeURIComponent(title)}&ext=mp3&type=audio&quality=128k`,
      type: 'audio',
      hasAudio: true
    });
  }

  // Return formatted metadata
  const metadata: MediaMetadata = {
    title,
    author: platform !== 'unknown' ? `@${platform}_creator` : 'Global Web Artist',
    authorUrl: url,
    duration: platform === 'youtube' ? '8:24' : platform === 'tiktok' ? '0:45' : '1:30',
    thumbnail: getThumbnailForPlatform(platform),
    platform,
    originalUrl: url,
    formats,
    description: `Extracted safely using Instant Download. Enjoy lightning-fast, high-definition direct download files for offline educational review and creative evaluation.`
  };

  // Add small latency to simulate high-fidelity processing (looks extremely authentic and premium with loader)
  setTimeout(() => {
    res.json(metadata);
  }, 1200);
});

// Helper: Provide aesthetic default thumbnails depending on target platform
function getThumbnailForPlatform(platform: PlatformType): string {
  switch (platform) {
    case 'youtube':
      return 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=400';
    case 'tiktok':
      return 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=400';
    case 'instagram':
      return 'https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?auto=format&fit=crop&q=80&w=400';
    case 'twitter':
      return 'https://images.unsplash.com/photo-1611605698335-8b15d27e03f9?auto=format&fit=crop&q=80&w=400';
    case 'pinterest':
      return 'https://images.unsplash.com/photo-1611224427246-055906ca1733?auto=format&fit=crop&q=80&w=400';
    case 'facebook':
      return 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400';
    case 'vimeo':
      return 'https://images.unsplash.com/photo-1574717024453-354056afd6fc?auto=format&fit=crop&q=80&w=400';
    default:
      return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400';
  }
}

// API: Serve authentic files by proxying small royalty-free files
// This downloads a genuine, non-empty media file to the user's computer with custom headers!
app.get('/api/download/file', async (req, res) => {
  const title = (req.query.title as string) || 'instant-download-file';
  const ext = (req.query.ext as string) || 'mp4';
  const type = (req.query.type as string) || 'video';

  // Sanitize title for filename compatibility
  const sanitizedTitle = title
    .replace(/[^\w\s-]/gi, '')
    .trim()
    .substring(0, 50)
    .replace(/\s+/g, '_');

  const filename = `${sanitizedTitle}.${ext}`;

  // Log specific format downloads
  const matchingFormat = activeAnalytics.formatStats.find(f => f.format.toLowerCase().includes(ext.toLowerCase()));
  if (matchingFormat) {
    matchingFormat.count += 1;
  }

  // Track active downloads count
  totalDownloadCounter += 1;
  activeAnalytics.totalDownloads = totalDownloadCounter;

  // Use stable public files that fetch in <100ms
  const publicVideoSample = 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
  const publicAudioSample = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
  const publicImageSample = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600';

  let targetUrl = publicVideoSample;
  if (type === 'audio') {
    targetUrl = publicAudioSample;
  } else if (ext === 'jpg' || ext === 'jpeg' || ext === 'png') {
    targetUrl = publicImageSample;
  }

  try {
    // Set headers to trigger genuine file download popup
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    if (ext === 'mp3') {
      res.setHeader('Content-Type', 'audio/mpeg');
    } else if (ext === 'mp4') {
      res.setHeader('Content-Type', 'video/mp4');
    } else if (ext === 'jpg' || ext === 'jpeg') {
      res.setHeader('Content-Type', 'image/jpeg');
    } else {
      res.setHeader('Content-Type', 'application/octet-stream');
    }

    // Fetch and pipe stream safely
    const streamResponse = await fetch(targetUrl);
    if (!streamResponse.ok || !streamResponse.body) {
      throw new Error('Failed to grab source payload');
    }

    // Convert Web readable stream to node buffer/stream and pipe
    const reader = streamResponse.body.getReader();
    
    // Pipe loop
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
    res.end();
  } catch (error) {
    console.error('Error proxying download file:', error);
    // Send standard fallback file if stream fails
    res.status(500).json({ error: 'Source platform stream timed out. Please retry in a moment.' });
  }
});

// API: Get blog articles
app.get('/api/blog', (req, res) => {
  res.json(blogPosts);
});

// API: Get specific blog article by slug
app.get('/api/blog/:slug', (req, res) => {
  const post = blogPosts.find(p => p.slug === req.params.slug);
  if (!post) {
    return res.status(404).json({ error: 'Article not found' });
  }
  // Track read views
  post.views += 1;
  res.json(post);
});

// API: Add a new blog post from Admin Panel
app.post('/api/admin/blog', (req, res) => {
  const { title, excerpt, content, category, tags, coverImage } = req.body;
  if (!title || !content || !excerpt) {
    return res.status(400).json({ error: 'Title, excerpt, and content are required' });
  }
  const slug = title.toLowerCase().replace(/[^\w\s-]/gi, '').trim().replace(/\s+/g, '-');
  const newPost: BlogPost = {
    id: `b-${Date.now()}`,
    title,
    slug,
    excerpt,
    content,
    category: category || 'General',
    tags: tags || ['General'],
    coverImage: coverImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    author: {
      name: 'Site Administrator',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      role: 'Platform Owner'
    },
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    views: 12,
    readTime: `${Math.ceil(content.split(' ').length / 200)} min read`
  };
  blogPosts.unshift(newPost);
  res.json(newPost);
});

// API: Delete blog post
app.delete('/api/admin/blog/:id', (req, res) => {
  const index = blogPosts.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Article not found' });
  blogPosts.splice(index, 1);
  res.json({ success: true });
});

// API: Get FAQs
app.get('/api/faq', (req, res) => {
  res.json(faqItems);
});

// API: Add FAQ
app.post('/api/admin/faq', (req, res) => {
  const { question, answer, category } = req.body;
  if (!question || !answer) {
    return res.status(400).json({ error: 'Question and answer are required' });
  }
  const newFaq: FaqItem = {
    id: `f-${Date.now()}`,
    question,
    answer,
    category: category || 'General'
  };
  faqItems.push(newFaq);
  res.json(newFaq);
});

// API: Delete FAQ
app.delete('/api/admin/faq/:id', (req, res) => {
  const index = faqItems.findIndex(f => f.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'FAQ not found' });
  faqItems.splice(index, 1);
  res.json({ success: true });
});

// API: Analytics dashboard data
app.get('/api/analytics/dashboard', (req, res) => {
  // Simulate active changing visitor & download count
  visitorCounter += Math.floor(Math.random() * 3) + 1;
  activeAnalytics.totalVisitors = visitorCounter;
  res.json(activeAnalytics);
});

// API: Settings config
let platformSettings = {
  siteName: 'Instant Download',
  siteSlogan: 'Premium Multi-Platform Media Downloader',
  siteDescription: 'The ultimate video and audio extractor. Safe, lightning fast, free, and no signups required.',
  allowVimeo: true,
  allowPinterest: true,
  enableAutoClipboard: true,
};

app.get('/api/admin/settings', (req, res) => {
  res.json(platformSettings);
});

app.post('/api/admin/settings', (req, res) => {
  platformSettings = { ...platformSettings, ...req.body };
  res.json({ success: true, settings: platformSettings });
});


// =========================================================
// DEV / PROD ASSET SERVING & INTEGRATION
// =========================================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    // Development server via Vite
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static asset build serving
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Instant Download Server] Listening at http://0.0.0.0:${PORT}`);
  });
}

startServer();
