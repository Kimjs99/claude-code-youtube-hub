import { promises as fs } from 'fs';
import path from 'path';
import { YouTubeVideo } from './youtube';
import { VideoSummary } from './claude';

export interface StoredVideo {
  id: number;
  youtubeId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  channelId: string;
  channelTitle: string;
  publishedAt: Date;
  duration?: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  tags: string[];
  categoryId?: number;
  language: string;
  aiSummary?: string;
  relevanceScore: number;
  qualityScore: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CollectionStats {
  totalVideos: number;
  lastCollection: Date | null;
  avgRelevanceScore: number;
  topChannels: { channelTitle: string; videoCount: number }[];
}

class FileStorage {
  private dataDir: string;
  private videosFile: string;

  constructor() {
    this.dataDir = path.join(process.cwd(), 'data');
    this.videosFile = path.join(this.dataDir, 'videos.json');
  }

  private async ensureDataDir(): Promise<void> {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
    } catch (error) {
      // Directory already exists or other error
    }
  }

  private async loadVideos(): Promise<StoredVideo[]> {
    try {
      await this.ensureDataDir();
      const data = await fs.readFile(this.videosFile, 'utf-8');
      const videos = JSON.parse(data);
      // Parse dates back from JSON
      return videos.map((video: any) => ({
        ...video,
        publishedAt: new Date(video.publishedAt),
        createdAt: new Date(video.createdAt),
        updatedAt: new Date(video.updatedAt),
      }));
    } catch (error) {
      // File doesn't exist or is corrupted, return empty array
      return [];
    }
  }

  private async saveVideos(videos: StoredVideo[]): Promise<void> {
    await this.ensureDataDir();
    await fs.writeFile(this.videosFile, JSON.stringify(videos, null, 2));
  }

  async saveVideo(
    video: YouTubeVideo & { relevanceScore: number; aiSummary?: VideoSummary },
    qualityScore: number
  ): Promise<boolean> {
    const videos = await this.loadVideos();
    
    // Check if video already exists
    const existingIndex = videos.findIndex(v => v.youtubeId === video.id);
    if (existingIndex >= 0) {
      console.log(`⏭️  Video already exists: "${video.title.substring(0, 50)}..."`);
      return false;
    }

    // Create new video record
    const newVideo: StoredVideo = {
      id: videos.length > 0 ? Math.max(...videos.map(v => v.id)) + 1 : 1,
      youtubeId: video.id,
      title: video.title,
      description: video.description || '',
      thumbnailUrl: video.thumbnails.high,
      channelId: video.channelId,
      channelTitle: video.channelTitle,
      publishedAt: new Date(video.publishedAt),
      duration: video.duration,
      viewCount: video.viewCount || 0,
      likeCount: video.likeCount || 0,
      commentCount: video.commentCount || 0,
      tags: video.tags || [],
      categoryId: video.categoryId ? parseInt(video.categoryId) : undefined,
      language: video.defaultLanguage || 'en',
      aiSummary: video.aiSummary?.summary || undefined,
      relevanceScore: video.relevanceScore,
      qualityScore: qualityScore,
      status: video.relevanceScore >= 0.7 ? 'approved' : 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    videos.push(newVideo);
    await this.saveVideos(videos);
    
    console.log(`✅ Saved video: "${video.title.substring(0, 50)}..." (ID: ${newVideo.id}, Score: ${video.relevanceScore.toFixed(2)})`);
    return true;
  }

  async getVideos(options?: {
    status?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    skip?: number;
    take?: number;
  }): Promise<{ videos: StoredVideo[]; total: number }> {
    let videos = await this.loadVideos();

    // Filter by status
    if (options?.status) {
      videos = videos.filter(v => v.status === options.status);
    }

    // Filter by search
    if (options?.search) {
      const searchLower = options.search.toLowerCase();
      videos = videos.filter(v => 
        v.title.toLowerCase().includes(searchLower) ||
        v.channelTitle.toLowerCase().includes(searchLower) ||
        v.description.toLowerCase().includes(searchLower)
      );
    }

    const total = videos.length;

    // Sort videos
    if (options?.sortBy) {
      videos.sort((a, b) => {
        const aValue = a[options.sortBy as keyof StoredVideo];
        const bValue = b[options.sortBy as keyof StoredVideo];
        
        let comparison = 0;
        if (aValue < bValue) comparison = -1;
        else if (aValue > bValue) comparison = 1;
        
        return options.sortOrder === 'desc' ? -comparison : comparison;
      });
    }

    // Pagination
    if (options?.skip || options?.take) {
      const skip = options.skip || 0;
      const take = options.take || videos.length;
      videos = videos.slice(skip, skip + take);
    }

    return { videos, total };
  }

  async getStats(): Promise<CollectionStats> {
    const videos = await this.loadVideos();
    
    if (videos.length === 0) {
      return {
        totalVideos: 0,
        lastCollection: null,
        avgRelevanceScore: 0,
        topChannels: [],
      };
    }

    // Calculate average relevance score
    const avgRelevanceScore = videos.reduce((sum, v) => sum + v.relevanceScore, 0) / videos.length;

    // Get last collection date (most recent video creation)
    const lastCollection = videos.length > 0 
      ? videos.reduce((latest, v) => v.createdAt > latest ? v.createdAt : latest, videos[0].createdAt)
      : null;

    // Get top channels
    const channelCounts: { [key: string]: number } = {};
    videos.forEach(v => {
      channelCounts[v.channelTitle] = (channelCounts[v.channelTitle] || 0) + 1;
    });

    const topChannels = Object.entries(channelCounts)
      .map(([channelTitle, videoCount]) => ({ channelTitle, videoCount }))
      .sort((a, b) => b.videoCount - a.videoCount)
      .slice(0, 5);

    return {
      totalVideos: videos.length,
      lastCollection,
      avgRelevanceScore,
      topChannels,
    };
  }

  async getVideoById(id: number): Promise<StoredVideo | null> {
    const videos = await this.loadVideos();
    return videos.find(v => v.id === id) || null;
  }

  async getVideoByYouTubeId(youtubeId: string): Promise<StoredVideo | null> {
    const videos = await this.loadVideos();
    return videos.find(v => v.youtubeId === youtubeId) || null;
  }

  async updateVideoStatus(id: number, status: string): Promise<boolean> {
    const videos = await this.loadVideos();
    const video = videos.find(v => v.id === id);
    
    if (!video) return false;
    
    video.status = status;
    video.updatedAt = new Date();
    
    await this.saveVideos(videos);
    return true;
  }
}

// Singleton instance
export const fileStorage = new FileStorage();