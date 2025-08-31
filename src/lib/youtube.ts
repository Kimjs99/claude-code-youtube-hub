import { google, youtube_v3 } from 'googleapis';

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnails: {
    default: string;
    medium: string;
    high: string;
    standard?: string;
    maxres?: string;
  };
  channelId: string;
  channelTitle: string;
  publishedAt: string;
  duration?: string;
  viewCount?: number;
  likeCount?: number;
  commentCount?: number;
  tags?: string[];
  categoryId?: string;
  defaultLanguage?: string;
}

export interface YouTubeSearchResult {
  videos: YouTubeVideo[];
  nextPageToken?: string;
  totalResults: number;
  apiCallsUsed: number;
}

export class YouTubeService {
  private youtube: youtube_v3.Youtube;
  private apiCallsUsed: number = 0;

  constructor() {
    const apiKey = process.env.YOUTUBE_API_KEY;
    if (!apiKey || apiKey === 'your_youtube_api_key_here') {
      console.warn('⚠️  YouTube API key not configured. Using fallback mode.');
      // Fallback mode - API 키가 없어도 에러를 던지지 않음
      this.youtube = google.youtube({
        version: 'v3',
        auth: 'fallback-mode',
      });
    } else {
      this.youtube = google.youtube({
        version: 'v3',
        auth: apiKey,
      });
    }
  }

  /**
   * Search for Claude Code related videos with enhanced filtering
   */
  async searchVideos(
    query: string,
    maxResults: number = 20,
    pageToken?: string,
    publishedAfter?: Date
  ): Promise<YouTubeSearchResult> {
    try {
      // API 키가 없는 경우 빈 결과 반환
      const apiKey = process.env.YOUTUBE_API_KEY;
      if (!apiKey || apiKey === 'your_youtube_api_key_here') {
        console.log('🔄 YouTube API key not available. Returning empty results.');
        return {
          videos: [],
          totalResults: 0,
          apiCallsUsed: 0,
        };
      }

      // Search for videos
      const searchResponse = await this.youtube.search.list({
        part: ['snippet'],
        q: query,
        type: ['video'],
        maxResults,
        pageToken,
        publishedAfter: publishedAfter?.toISOString(),
        relevanceLanguage: 'en',
        safeSearch: 'moderate',
        videoDefinition: 'any',
        order: 'relevance',
      });

      this.apiCallsUsed++;

      const videoIds = searchResponse.data.items?.map(item => item.id?.videoId).filter(Boolean) || [];
      
      if (videoIds.length === 0) {
        return {
          videos: [],
          nextPageToken: searchResponse.data.nextPageToken || undefined,
          totalResults: searchResponse.data.pageInfo?.totalResults || 0,
          apiCallsUsed: this.apiCallsUsed,
        };
      }

      // Get detailed video information
      const videosResponse = await this.youtube.videos.list({
        part: ['snippet', 'statistics', 'contentDetails'],
        id: videoIds as string[],
      });

      this.apiCallsUsed++;

      const videos: YouTubeVideo[] = videosResponse.data.items?.map(item => {
        const snippet = item.snippet!;
        const statistics = item.statistics;
        const contentDetails = item.contentDetails;

        return {
          id: item.id!,
          title: snippet.title!,
          description: snippet.description || '',
          thumbnails: {
            default: snippet.thumbnails?.default?.url!,
            medium: snippet.thumbnails?.medium?.url!,
            high: snippet.thumbnails?.high?.url!,
            standard: snippet.thumbnails?.standard?.url,
            maxres: snippet.thumbnails?.maxres?.url,
          },
          channelId: snippet.channelId!,
          channelTitle: snippet.channelTitle!,
          publishedAt: snippet.publishedAt!,
          duration: contentDetails?.duration,
          viewCount: parseInt(statistics?.viewCount || '0'),
          likeCount: parseInt(statistics?.likeCount || '0'),
          commentCount: parseInt(statistics?.commentCount || '0'),
          tags: snippet.tags,
          categoryId: snippet.categoryId,
          defaultLanguage: snippet.defaultLanguage,
        };
      }).filter(video => this.preFilterVideo(video)) || [];

      return {
        videos,
        nextPageToken: searchResponse.data.nextPageToken || undefined,
        totalResults: searchResponse.data.pageInfo?.totalResults || 0,
        apiCallsUsed: this.apiCallsUsed,
      };

    } catch (error) {
      console.error('YouTube API error:', error);
      throw new Error(`Failed to search YouTube videos: ${error}`);
    }
  }

  /**
   * Get channel information
   */
  async getChannelInfo(channelId: string) {
    try {
      const response = await this.youtube.channels.list({
        part: ['snippet', 'statistics'],
        id: [channelId],
      });

      this.apiCallsUsed++;

      const channel = response.data.items?.[0];
      if (!channel) {
        throw new Error('Channel not found');
      }

      return {
        id: channel.id!,
        title: channel.snippet?.title!,
        description: channel.snippet?.description || '',
        thumbnails: channel.snippet?.thumbnails,
        subscriberCount: parseInt(channel.statistics?.subscriberCount || '0'),
        videoCount: parseInt(channel.statistics?.videoCount || '0'),
        viewCount: parseInt(channel.statistics?.viewCount || '0'),
        country: channel.snippet?.country,
      };

    } catch (error) {
      console.error('YouTube Channel API error:', error);
      throw new Error(`Failed to get channel info: ${error}`);
    }
  }

  /**
   * Pre-filter videos before relevance scoring (whitelist approach)
   */
  private preFilterVideo(video: YouTubeVideo): boolean {
    const title = video.title.toLowerCase();
    const description = video.description.toLowerCase();
    const channelName = video.channelTitle.toLowerCase();

    // 1. 화이트리스트: 이 중 하나는 반드시 포함되어야 함
    const requiredPhrases = [
      'claude code',
      'anthropic claude code',
      'claude cli',
      'anthropic cli'
    ];

    const hasRequiredPhrase = requiredPhrases.some(phrase => {
      return title.includes(phrase) || description.includes(phrase);
    });

    if (!hasRequiredPhrase) {
      console.log(`❌ Pre-filter rejected: "${video.title}" - Missing required Claude Code phrases`);
      return false;
    }

    // 2. 블랙리스트: 이런 내용이 있으면 무조건 제외 (단어 경계 사용)
    const blacklistPatterns = [
      // 엔터테인먼트
      /\b(music|song|dance|singer|band|concert|album)\b/i,
      /\b(movie|film|cinema|trailer)\b/i,
      /\b(game|gaming|minecraft|fortnite|roblox|gameplay)\b/i,
      /\b(meme|funny|joke|prank|comedy)\b/i,
      
      // 일상/라이프스타일
      /\b(food|cooking|recipe|restaurant)\b/i,
      /\b(travel|vacation|trip|tour)\b/i,
      /\b(fashion|makeup|beauty|style|outfit)\b/i,
      /\b(health|fitness|workout|diet|weight)\b/i,
      /\b(car|vehicle|driving|automotive)\b/i,
      
      // 기타 주제
      /\b(politics|election|government)\b/i,
      /\b(sports|football|basketball|soccer|tennis)\b/i,
      /\b(unboxing|haul|shopping)\b/i,
      /\b(crypto|bitcoin|trading|investment)\b/i,
      /\b(vlog|daily)\b/i,
      
      // 일반적인 AI 콘텐츠 (Claude Code 아닌) - 더 구체적으로
      /\b(chatgpt|openai|gpt-4|midjourney)\b/i,
      /stable\s+diffusion|dall-?e|ai\s+art/i
    ];

    const matchedPattern = blacklistPatterns.find(pattern => {
      return pattern.test(title) || pattern.test(description) || pattern.test(channelName);
    });

    if (matchedPattern) {
      console.log(`❌ Pre-filter rejected: "${video.title}" - Matched pattern: ${matchedPattern}`);
      return false;
    }

    // 3. 개발/기술 컨텍스트 요구
    const developmentKeywords = [
      'code', 'coding', 'programming', 'development', 'developer',
      'software', 'ai', 'cli', 'tutorial', 'guide', 'how to',
      'setup', 'install', 'configuration', 'workflow', 'tool'
    ];

    const hasDevelopmentContext = developmentKeywords.some(keyword => {
      return title.includes(keyword) || description.includes(keyword) || channelName.includes(keyword);
    });

    if (!hasDevelopmentContext) {
      console.log(`❌ Pre-filter rejected: "${video.title}" - Missing development context`);
      return false;
    }

    // 4. 신뢰할 수 있는 채널 또는 충분한 조회수
    const trustedChannels = [
      'anthropic', 'claude', 'tech', 'code', 'programming', 'development', 'tutorial'
    ];

    const isTrustedChannel = trustedChannels.some(channel => 
      channelName.includes(channel)
    );

    const hasMinimumEngagement = video.viewCount >= 100; // 최소 조회수

    if (!isTrustedChannel && !hasMinimumEngagement) {
      console.log(`❌ Pre-filter rejected: "${video.title}" - Not trusted channel and low engagement`);
      return false;
    }

    console.log(`✅ Pre-filter passed: "${video.title}"`);
    return true;
  }

  /**
   * Calculate relevance score for Claude Code content
   */
  calculateRelevanceScore(video: YouTubeVideo): number {
    const title = video.title.toLowerCase();
    const description = video.description.toLowerCase();
    const channelName = video.channelTitle.toLowerCase();
    const tags = video.tags?.map(tag => tag.toLowerCase()) || [];
    
    // 필수 키워드 - 이 중 하나는 반드시 포함되어야 함
    const requiredKeywords = [
      'claude code',
      'anthropic claude code',
      'claude cli',
      'anthropic cli'
    ];

    // 관련 키워드들
    const primaryKeywords = [
      'claude',
      'anthropic',
      'ai assistant',
      'ai coding',
      'ai development',
      'code assistant'
    ];

    const developmentKeywords = [
      'programming',
      'coding',
      'development',
      'developer',
      'software',
      'tutorial',
      'guide',
      'how to',
      'getting started',
      'setup',
      'installation'
    ];

    // 제외할 키워드들 (더 포괄적)
    const negativeKeywords = [
      'minecraft',
      'game',
      'gaming',
      'music',
      'song',
      'dance',
      'food',
      'cooking',
      'travel',
      'vlog',
      'unboxing',
      'review' // 일반 제품 리뷰
    ];

    // 신뢰할 수 있는 채널들
    const trustedChannels = [
      'anthropic',
      'claude',
      'ai development',
      'tech tutorials',
      'coding',
      'programming'
    ];

    let score = 0;
    let hasRequiredKeyword = false;

    // 1. 필수 키워드 체크 (필수!)
    requiredKeywords.forEach(keyword => {
      if (title.includes(keyword) || description.includes(keyword) || tags.includes(keyword)) {
        hasRequiredKeyword = true;
        score += 0.5; // 높은 점수
      }
    });

    // 필수 키워드가 없으면 낮은 점수
    if (!hasRequiredKeyword) {
      // 대안적 체크: Claude + 개발 관련 키워드 조합
      const hasClaudeAndDev = (title.includes('claude') || description.includes('claude') || channelName.includes('claude')) &&
        developmentKeywords.some(keyword => 
          title.includes(keyword) || description.includes(keyword) || tags.includes(keyword)
        );
      
      if (!hasClaudeAndDev) {
        return 0; // 관련성 없음으로 판단
      } else {
        score = 0.3; // 기본 점수
      }
    }

    // 2. 주요 키워드 점수 (제목에서 높은 가중치)
    primaryKeywords.forEach(keyword => {
      if (title.includes(keyword)) {
        score += 0.2;
      }
      if (description.includes(keyword)) {
        score += 0.1;
      }
      if (tags.includes(keyword)) {
        score += 0.05;
      }
    });

    // 3. 개발 관련 키워드
    developmentKeywords.forEach(keyword => {
      if (title.includes(keyword)) {
        score += 0.1;
      }
      if (description.includes(keyword)) {
        score += 0.05;
      }
    });

    // 4. 부정적 키워드 패널티 (강화)
    negativeKeywords.forEach(keyword => {
      if (title.includes(keyword) || description.includes(keyword)) {
        score -= 0.5; // 강한 패널티
      }
    });

    // 5. 채널 신뢰도
    trustedChannels.forEach(channel => {
      if (channelName.includes(channel)) {
        score += 0.2;
      }
    });

    // 6. 영상 품질 지표
    if (video.viewCount && video.viewCount > 1000) {
      score += 0.05;
    }
    
    if (video.likeCount && video.viewCount && video.viewCount > 0) {
      const likeRatio = video.likeCount / video.viewCount;
      if (likeRatio > 0.02) { // 2% 이상 좋아요 비율
        score += 0.05;
      }
    }

    // 7. 최신성 보너스
    const publishDate = new Date(video.publishedAt);
    const daysSincePublish = (Date.now() - publishDate.getTime()) / (1000 * 60 * 60 * 24);
    if (daysSincePublish <= 30) {
      score += 0.1;
    }

    // 8. 영상 길이 고려 (너무 짧거나 너무 긴 영상 제외)
    if (video.duration) {
      const duration = this.parseDuration(video.duration);
      if (duration < 60) { // 1분 미만
        score -= 0.2;
      } else if (duration > 7200) { // 2시간 초과
        score -= 0.1;
      } else if (duration >= 300 && duration <= 3600) { // 5분-1시간 (좋은 길이)
        score += 0.05;
      }
    }

    return Math.min(Math.max(score, 0), 1); // 0-1 사이로 제한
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
   * Get API calls used in current session
   */
  getApiCallsUsed(): number {
    return this.apiCallsUsed;
  }

  /**
   * Reset API calls counter
   */
  resetApiCallsCounter(): void {
    this.apiCallsUsed = 0;
  }
}