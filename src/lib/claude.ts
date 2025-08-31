import Anthropic from '@anthropic-ai/sdk';

export interface VideoSummary {
  summary: string;
  keyPoints: string[];
  topics: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  relevanceScore: number;
}

export class ClaudeService {
  private anthropic: Anthropic;

  constructor() {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error('Anthropic API key is required');
    }

    this.anthropic = new Anthropic({
      apiKey,
    });
  }

  /**
   * Generate AI summary for a YouTube video
   */
  async generateVideoSummary(
    title: string,
    description: string,
    duration?: string,
    tags?: string[]
  ): Promise<VideoSummary> {
    try {
      const prompt = this.createSummaryPrompt(title, description, duration, tags);

      const response = await this.anthropic.messages.create({
        model: 'claude-3-haiku-20240307',
        max_tokens: 1000,
        temperature: 0.3,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      });

      const content = response.content[0];
      if (content.type !== 'text') {
        throw new Error('Unexpected response type from Claude');
      }

      return this.parseSummaryResponse(content.text);

    } catch (error) {
      console.error('Claude API error:', error);
      throw new Error(`Failed to generate summary: ${error}`);
    }
  }

  /**
   * Analyze multiple videos for batch processing
   */
  async analyzeVideos(videos: Array<{
    title: string;
    description: string;
    duration?: string;
    tags?: string[];
  }>): Promise<VideoSummary[]> {
    const summaries: VideoSummary[] = [];

    // Process in batches to avoid rate limits
    const batchSize = 5;
    for (let i = 0; i < videos.length; i += batchSize) {
      const batch = videos.slice(i, i + batchSize);
      
      const batchPromises = batch.map(video =>
        this.generateVideoSummary(
          video.title,
          video.description,
          video.duration,
          video.tags
        )
      );

      try {
        const batchResults = await Promise.all(batchPromises);
        summaries.push(...batchResults);
      } catch (error) {
        console.error(`Batch processing error for videos ${i}-${i + batchSize}:`, error);
        // Add empty summaries for failed batch
        summaries.push(...batch.map(() => this.getEmptySummary()));
      }

      // Small delay between batches
      if (i + batchSize < videos.length) {
        await this.delay(1000);
      }
    }

    return summaries;
  }

  /**
   * Create prompt for video summary generation
   */
  private createSummaryPrompt(
    title: string,
    description: string,
    duration?: string,
    tags?: string[]
  ): string {
    return `You are an expert analyst specialized in evaluating Claude Code related content. Analyze this YouTube video and provide a structured summary:

Title: "${title}"

Description: "${description}"

${duration ? `Duration: ${duration}` : ''}

${tags && tags.length > 0 ? `Tags: ${tags.join(', ')}` : ''}

Claude Code is Anthropic's official CLI tool for AI-powered development. It allows developers to interact with Claude AI directly from their terminal and integrate it into development workflows.

Please provide a JSON response with the following structure:
{
  "summary": "A concise 2-3 sentence summary of what this video covers",
  "keyPoints": ["Key point 1", "Key point 2", "Key point 3"],
  "topics": ["Topic 1", "Topic 2"],
  "difficulty": "beginner|intermediate|advanced",
  "relevanceScore": 0.0-1.0
}

CRITICAL EVALUATION CRITERIA:
1. MUST be specifically about Claude Code CLI tool (not just general Claude AI or coding)
2. Should cover actual CLI commands, installation, usage, or workflows
3. Must mention Anthropic's Claude Code or CLI explicitly
4. Should provide practical value for developers using Claude Code

RELEVANCE SCORING GUIDE:
- 0.9-1.0: Direct Claude Code tutorial/demo with CLI commands
- 0.7-0.8: Claude Code related with some practical examples
- 0.5-0.6: Mentions Claude Code but limited practical content
- 0.3-0.4: General Claude AI with minimal CLI reference
- 0.0-0.2: Not about Claude Code or general coding content

Be extremely strict in your relevance assessment. If the video is not specifically about Claude Code CLI tool, rate it 0.2 or lower.`;
  }

  /**
   * Parse Claude's response and extract structured data
   */
  private parseSummaryResponse(response: string): VideoSummary {
    try {
      // Try to extract JSON from the response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }

      const parsed = JSON.parse(jsonMatch[0]);

      return {
        summary: parsed.summary || 'No summary available',
        keyPoints: parsed.keyPoints || [],
        topics: parsed.topics || [],
        difficulty: this.validateDifficulty(parsed.difficulty),
        duration: parsed.duration || 'Unknown',
        relevanceScore: Math.max(0, Math.min(1, parseFloat(parsed.relevanceScore) || 0)),
      };

    } catch (error) {
      console.error('Failed to parse Claude response:', error);
      return this.getEmptySummary();
    }
  }

  /**
   * Validate difficulty level
   */
  private validateDifficulty(difficulty: string): 'beginner' | 'intermediate' | 'advanced' {
    const validDifficulties = ['beginner', 'intermediate', 'advanced'];
    return validDifficulties.includes(difficulty) 
      ? difficulty as 'beginner' | 'intermediate' | 'advanced'
      : 'intermediate';
  }

  /**
   * Get empty summary for failed cases
   */
  private getEmptySummary(): VideoSummary {
    return {
      summary: 'Summary generation failed',
      keyPoints: [],
      topics: [],
      difficulty: 'intermediate',
      duration: 'Unknown',
      relevanceScore: 0.5,
    };
  }

  /**
   * Simple delay utility
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Calculate cost estimation for summary generation
   */
  estimateCost(videoCount: number): number {
    // Rough estimation based on Haiku pricing
    const avgTokensPerRequest = 500; // Input + output
    const costPerMToken = 0.25; // $0.25 per million tokens for Haiku
    
    return (videoCount * avgTokensPerRequest * costPerMToken) / 1000000;
  }
}