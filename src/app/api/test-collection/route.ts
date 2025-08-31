import { NextRequest, NextResponse } from 'next/server';
import { VideoCollectorService } from '@/lib/collector';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      testKeyword = '"Claude Code" tutorial',
      maxResults = 5,
      enableAISummary = false, // 테스트용으로 비활성화
    } = body;

    console.log('🧪 Starting test collection...');
    
    const collector = new VideoCollectorService();
    const result = await collector.collectVideos({
      maxResultsPerKeyword: maxResults,
      minRelevanceScore: 0.4, // 테스트용 낮은 임계값
      enableAISummary,
      publishedAfter: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30일 전
      keywords: [testKeyword],
    });

    // 상세한 로그 출력
    console.log('🧪 Test Collection Results:', {
      keyword: testKeyword,
      videosFound: result.videosFound,
      videosAdded: result.videosAdded,
      videosRejected: result.videosRejected,
      success: result.success,
      errors: result.errors,
      apiCallsUsed: result.apiCallsUsed,
    });

    return NextResponse.json({
      success: true,
      testKeyword,
      result,
      summary: {
        keyword: testKeyword,
        found: result.videosFound,
        added: result.videosAdded,
        rejected: result.videosRejected,
        rejectionRate: result.videosFound > 0 ? 
          ((result.videosRejected / result.videosFound) * 100).toFixed(1) + '%' : '0%',
      }
    });

  } catch (error) {
    console.error('❌ Test collection failed:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Test collection failed', 
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Test Collection API',
    usage: 'POST with { testKeyword: "search term", maxResults: 5 }',
    availableKeywords: [
      '"Claude Code" tutorial',
      '"Claude Code" setup',
      '"Claude CLI" demo',
      '"Anthropic Claude Code"',
      'Claude development workflow'
    ]
  });
}