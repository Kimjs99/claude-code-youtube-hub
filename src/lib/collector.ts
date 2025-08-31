import { YouTubeService, YouTubeVideo } from './youtube';
import { ClaudeService, VideoSummary } from './claude';
import { fileStorage } from './storage';

export interface CollectionResult {
  success: boolean;
  videosFound: number;
  videosAdded: number;
  videosRejected: number;
  apiCallsUsed: number;
  errors: string[];
  summary: {
    keywords: string[];
    totalCost: number;
    processingTime: number;
  };
}

export interface CollectionOptions {
  maxResultsPerKeyword?: number;
  minRelevanceScore?: number;
  enableAISummary?: boolean;
  publishedAfter?: Date;
  keywords?: string[];
}

export class VideoCollectorService {
  private youtubeService: YouTubeService;
  private claudeService: ClaudeService;
  
  constructor() {
    this.youtubeService = new YouTubeService();
    this.claudeService = new ClaudeService();
  }

  /**
   * Main collection method - searches and processes videos
   */
  async collectVideos(options: CollectionOptions = {}): Promise<CollectionResult> {
    const startTime = Date.now();
    const errors: string[] = [];
    let videosFound = 0;
    let videosAdded = 0;
    let videosRejected = 0;

    const {
      maxResultsPerKeyword = 15,
      minRelevanceScore = 0.5, // 더 엄격한 기본값
      enableAISummary = true,
      publishedAfter = this.getDefaultPublishedAfter(),
      keywords = this.getDefaultKeywords(),
    } = options;

    try {
      console.log(`Starting video collection with ${keywords.length} keywords`);

      const allVideos: (YouTubeVideo & { relevanceScore: number; aiSummary?: VideoSummary })[] = [];

      // Search for videos with each keyword
      for (const keyword of keywords) {
        try {
          console.log(`Searching for keyword: "${keyword}"`);
          
          const searchResult = await this.youtubeService.searchVideos(
            keyword,
            maxResultsPerKeyword,
            undefined,
            publishedAfter
          );

          videosFound += searchResult.videos.length;

          // Calculate relevance scores
          const videosWithRelevance = searchResult.videos.map(video => ({
            ...video,
            relevanceScore: this.youtubeService.calculateRelevanceScore(video),
          }));

          // Filter by relevance score and additional criteria
          const relevantVideos = videosWithRelevance.filter(
            video => video.relevanceScore >= minRelevanceScore && this.isVideoRelevant(video)
          );

          console.log(`Found ${searchResult.videos.length} videos, ${relevantVideos.length} relevant`);
          
          allVideos.push(...relevantVideos);
          videosRejected += searchResult.videos.length - relevantVideos.length;

        } catch (error) {
          const errorMsg = `Failed to search for keyword "${keyword}": ${error}`;
          console.error(errorMsg);
          errors.push(errorMsg);
        }
      }

      // Remove duplicates based on YouTube ID
      const uniqueVideos = this.removeDuplicateVideos(allVideos);
      console.log(`After deduplication: ${uniqueVideos.length} unique videos`);

      // Generate AI summaries if enabled
      if (enableAISummary && uniqueVideos.length > 0) {
        try {
          console.log('Generating AI summaries...');
          const summaries = await this.claudeService.analyzeVideos(
            uniqueVideos.map(video => ({
              title: video.title,
              description: video.description,
              duration: video.duration,
              tags: video.tags,
            }))
          );

          // Attach summaries to videos
          uniqueVideos.forEach((video, index) => {
            video.aiSummary = summaries[index];
            // Update relevance score based on AI analysis
            if (summaries[index].relevanceScore > 0) {
              video.relevanceScore = Math.max(video.relevanceScore, summaries[index].relevanceScore);
            }
          });

        } catch (error) {
          const errorMsg = `AI summary generation failed: ${error}`;
          console.error(errorMsg);
          errors.push(errorMsg);
        }
      }

      // Final filtering after AI analysis - apply stricter criteria
      const finalVideos = uniqueVideos.filter(video => {
        // AI 분석 후에는 더 엄격한 기준 적용
        const aiAnalyzedMinScore = enableAISummary ? 0.6 : minRelevanceScore;
        
        // AI 요약이 활성화된 경우 AI 점수도 고려
        const finalRelevanceScore = video.aiSummary?.relevanceScore 
          ? Math.max(video.relevanceScore, video.aiSummary.relevanceScore)
          : video.relevanceScore;

        const meetsScoreThreshold = finalRelevanceScore >= aiAnalyzedMinScore;
        
        // 추가 검증: 제목에 최소한 하나의 필수 키워드는 있어야 함
        const hasEssentialKeywords = [
          'claude code', 'claude cli', 'anthropic claude', 'anthropic cli'
        ].some(keyword => video.title.toLowerCase().includes(keyword));

        if (meetsScoreThreshold && !hasEssentialKeywords) {
          // 점수는 높지만 필수 키워드가 없는 경우 로그 출력
          console.log(`Borderline video "${video.title}" - score: ${finalRelevanceScore}, but missing essential keywords`);
        }

        return meetsScoreThreshold;
      });

      videosAdded = finalVideos.length;
      videosRejected += uniqueVideos.length - finalVideos.length;

      // TODO: Save to database here
      await this.saveVideosToDatabase(finalVideos);

      const processingTime = Date.now() - startTime;
      const estimatedCost = enableAISummary ? this.claudeService.estimateCost(finalVideos.length) : 0;

      console.log(`Collection completed: ${videosAdded} videos added, ${videosRejected} rejected`);

      return {
        success: errors.length === 0,
        videosFound,
        videosAdded,
        videosRejected,
        apiCallsUsed: this.youtubeService.getApiCallsUsed(),
        errors,
        summary: {
          keywords,
          totalCost: estimatedCost,
          processingTime,
        },
      };

    } catch (error) {
      const errorMsg = `Video collection failed: ${error}`;
      console.error(errorMsg);
      errors.push(errorMsg);

      return {
        success: false,
        videosFound,
        videosAdded,
        videosRejected,
        apiCallsUsed: this.youtubeService.getApiCallsUsed(),
        errors,
        summary: {
          keywords,
          totalCost: 0,
          processingTime: Date.now() - startTime,
        },
      };
    }
  }

  /**
   * Additional manual relevance check for videos
   */
  private isVideoRelevant(video: YouTubeVideo & { relevanceScore: number }): boolean {
    const title = video.title.toLowerCase();
    const description = video.description.toLowerCase();
    const channelName = video.channelTitle.toLowerCase();

    // 확실히 제외할 내용들
    const excludePatterns = [
      /minecraft|gaming|game/,
      /music|song|dance|singer/,
      /food|cooking|recipe/,
      /travel|vacation|trip/,
      /unboxing|review.*product/,
      /makeup|fashion|style/,
      /sports|football|basketball/,
      /news.*(?!tech|ai|development)/,
      /politics|election/,
      /health|fitness|workout/,
      /movie|film|cinema/,
      /car|vehicle|driving/,
    ];

    // 제목, 설명, 채널명 중 하나라도 제외 패턴과 매치되면 제외
    const shouldExclude = excludePatterns.some(pattern => 
      pattern.test(title) || pattern.test(description) || pattern.test(channelName)
    );

    if (shouldExclude) {
      console.log(`Excluding video "${video.title}" due to content filter`);
      return false;
    }

    // Claude Code와 관련된 필수 요소 체크
    const hasClaudeReference = title.includes('claude') || description.includes('claude') || 
                              channelName.includes('claude') || channelName.includes('anthropic');
    
    const hasDevelopmentContext = [
      'code', 'coding', 'programming', 'development', 'developer', 
      'software', 'ai', 'assistant', 'cli', 'tool', 'tutorial'
    ].some(keyword => 
      title.includes(keyword) || description.includes(keyword) || channelName.includes(keyword)
    );

    // Claude 언급이 있고 개발 관련 컨텍스트가 있어야 함
    if (!hasClaudeReference || !hasDevelopmentContext) {
      console.log(`Excluding video "${video.title}" - missing Claude or development context`);
      return false;
    }

    // 영상 길이 체크 (너무 짧은 영상 제외)
    if (video.duration) {
      const duration = this.parseDuration(video.duration);
      if (duration < 120) { // 2분 미만
        console.log(`Excluding video "${video.title}" - too short (${duration}s)`);
        return false;
      }
    }

    // 조회수가 너무 적은 영상 제외 (스팸 가능성)
    if (video.viewCount !== undefined && video.viewCount < 50) {
      console.log(`Excluding video "${video.title}" - too few views (${video.viewCount})`);
      return false;
    }

    return true;
  }

  /**
   * Parse ISO 8601 duration to seconds
   */
  private parseDuration(duration: string): number {
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return 0;
    
    const hours = parseInt(match[1] || '0');
    const minutes = parseInt(match[2] || '0');
    const seconds = parseInt(match[3] || '0');
    
    return hours * 3600 + minutes * 60 + seconds;
  }

  /**
   * Remove duplicate videos based on YouTube ID
   */
  private removeDuplicateVideos<T extends { id: string }>(videos: T[]): T[] {
    const seen = new Set<string>();
    return videos.filter(video => {
      if (seen.has(video.id)) {
        return false;
      }
      seen.add(video.id);
      return true;
    });
  }

  /**
   * Get default search keywords (ultra-specific)
   */
  private getDefaultKeywords(): string[] {
    return [
      // 가장 구체적인 검색어들만 사용
      '"Claude Code" tutorial',
      '"Claude Code" guide', 
      '"Claude Code" setup',
      '"Claude Code" installation',
      '"Claude Code" demo',
      '"Claude CLI" tutorial',
      '"Anthropic Claude Code"',
      '"Claude Code" workflow',
      // 추가로 매우 구체적인 조합
      'Anthropic Claude development CLI',
      'Claude Code commands tutorial',
    ];
  }

  /**
   * Get default published after date (last 7 days)
   */
  private getDefaultPublishedAfter(): Date {
    const date = new Date();
    date.setDate(date.getDate() - 7);
    return date;
  }

  /**
   * Save videos to storage using file-based storage
   */
  private async saveVideosToDatabase(
    videos: (YouTubeVideo & { relevanceScore: number; aiSummary?: VideoSummary })[]
  ): Promise<void> {
    console.log(`💾 Saving ${videos.length} videos to storage...`);
    
    let savedCount = 0;
    let skippedCount = 0;
    
    for (const video of videos) {
      try {
        const qualityScore = this.calculateQualityScore(video);
        const wasSaved = await fileStorage.saveVideo(video, qualityScore);
        
        if (wasSaved) {
          savedCount++;
        } else {
          skippedCount++;
        }

      } catch (error) {
        console.error(`❌ Failed to save video "${video.title.substring(0, 50)}...":`, error);
        // Continue processing other videos even if one fails
      }
    }

    console.log(`💾 Storage save completed: ${savedCount} saved, ${skippedCount} skipped`);
  }

  /**
   * Calculate quality score based on engagement metrics
   */
  private calculateQualityScore(video: YouTubeVideo & { relevanceScore: number }): number {
    let score = 0.5; // Base score

    // Views to likes ratio (higher is better)
    if (video.viewCount && video.likeCount && video.viewCount > 0) {
      const likeRatio = video.likeCount / video.viewCount;
      score += Math.min(likeRatio * 20, 0.2); // Max 0.2 bonus
    }

    // Comment engagement
    if (video.viewCount && video.commentCount && video.viewCount > 0) {
      const commentRatio = video.commentCount / video.viewCount;
      score += Math.min(commentRatio * 50, 0.1); // Max 0.1 bonus
    }

    // Recent video bonus
    const daysSincePublish = (Date.now() - new Date(video.publishedAt).getTime()) / (1000 * 60 * 60 * 24);
    if (daysSincePublish <= 30) {
      score += 0.1;
    }

    // Channel subscriber bonus (estimate based on view count)
    if (video.viewCount && video.viewCount > 1000) {
      score += 0.1;
    }

    return Math.min(Math.max(score, 0), 1);
  }

  /**
   * Get collection statistics from storage
   */
  async getCollectionStats(): Promise<{
    totalVideos: number;
    lastCollection: Date | null;
    avgRelevanceScore: number;
    topChannels: { channelTitle: string; videoCount: number }[];
  }> {
    try {
      return await fileStorage.getStats();
    } catch (error) {
      console.error('Failed to get collection stats:', error);
      return {
        totalVideos: 0,
        lastCollection: null,
        avgRelevanceScore: 0,
        topChannels: [],
      };
    }
  }
}