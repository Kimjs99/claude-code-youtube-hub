import { NextRequest, NextResponse } from 'next/server';
import { VideoCollectorService } from '@/lib/collector';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      maxResultsPerKeyword = 15,
      minRelevanceScore = 0.6, // 더 엄격한 기본값
      enableAISummary = true,
      publishedAfterDays = 7,
      keywords,
    } = body;

    // Calculate published after date
    const publishedAfter = new Date();
    publishedAfter.setDate(publishedAfter.getDate() - publishedAfterDays);

    const collector = new VideoCollectorService();
    const result = await collector.collectVideos({
      maxResultsPerKeyword,
      minRelevanceScore,
      enableAISummary,
      publishedAfter,
      keywords,
    });

    // Log collection result for monitoring
    console.log('Collection result:', {
      success: result.success,
      videosAdded: result.videosAdded,
      apiCalls: result.apiCallsUsed,
      errors: result.errors.length,
    });

    return NextResponse.json(result);

  } catch (error) {
    console.error('Collection API error:', error);
    return NextResponse.json(
      { error: 'Failed to collect videos', details: error },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const collector = new VideoCollectorService();
    const stats = await collector.getCollectionStats();

    return NextResponse.json({
      success: true,
      stats,
    });

  } catch (error) {
    console.error('Collection stats API error:', error);
    return NextResponse.json(
      { error: 'Failed to get collection stats', details: error },
      { status: 500 }
    );
  }
}