import { NextResponse } from 'next/server';
import { VideoCollectorService } from '@/lib/collector';

// Mock data for development - replace with database queries
const mockDashboardData = {
  overview: {
    totalVideos: 847,
    newVideosToday: 12,
    newVideosThisWeek: 89,
    avgRelevanceScore: 0.76,
    totalChannels: 156,
    lastCollectionRun: '2024-01-24T09:00:00Z',
    nextCollectionRun: '2024-01-25T09:00:00Z',
  },
  
  recentVideos: [
    {
      id: 1,
      title: 'Claude Code 2.0: What\'s New and Improved',
      channel_title: 'Anthropic',
      published_at: '2024-01-24T08:30:00Z',
      view_count: 2450,
      relevance_score: 0.98,
      thumbnail_url: 'https://img.youtube.com/vi/abc123/maxresdefault.jpg',
    },
    {
      id: 2,
      title: 'Building AI Apps with Claude Code CLI',
      channel_title: 'TechTutorials',
      published_at: '2024-01-24T06:15:00Z',
      view_count: 1820,
      relevance_score: 0.89,
      thumbnail_url: 'https://img.youtube.com/vi/def456/maxresdefault.jpg',
    },
    {
      id: 3,
      title: 'Claude Code vs Other AI Development Tools',
      channel_title: 'DevComparisons',
      published_at: '2024-01-23T16:45:00Z',
      view_count: 3200,
      relevance_score: 0.82,
      thumbnail_url: 'https://img.youtube.com/vi/ghi789/maxresdefault.jpg',
    },
  ],

  topChannels: [
    {
      channel_title: 'Anthropic',
      video_count: 28,
      avg_view_count: 15420,
      avg_relevance_score: 0.94,
      subscriber_estimate: 125000,
    },
    {
      channel_title: 'AI Development Hub',
      video_count: 19,
      avg_view_count: 8750,
      avg_relevance_score: 0.87,
      subscriber_estimate: 45000,
    },
    {
      channel_title: 'Code with Claude',
      video_count: 15,
      avg_view_count: 6200,
      avg_relevance_score: 0.91,
      subscriber_estimate: 32000,
    },
    {
      channel_title: 'TechTutorials',
      video_count: 12,
      avg_view_count: 4800,
      avg_relevance_score: 0.78,
      subscriber_estimate: 28000,
    },
    {
      channel_title: 'DevComparisons',
      video_count: 8,
      avg_view_count: 9200,
      avg_relevance_score: 0.83,
      subscriber_estimate: 56000,
    },
  ],

  popularVideos: [
    {
      id: 1,
      title: 'Complete Claude Code Masterclass - 2 Hour Tutorial',
      channel_title: 'AI Development Hub',
      view_count: 45200,
      like_count: 1850,
      comment_count: 342,
      relevance_score: 0.95,
      published_at: '2024-01-10T10:00:00Z',
    },
    {
      id: 2,
      title: 'Claude Code Best Practices for Teams',
      channel_title: 'Anthropic',
      view_count: 32800,
      like_count: 1420,
      comment_count: 198,
      relevance_score: 0.92,
      published_at: '2024-01-15T14:30:00Z',
    },
    {
      id: 3,
      title: 'Building a Full-Stack App with Claude Code',
      channel_title: 'Code with Claude',
      view_count: 28400,
      like_count: 1260,
      comment_count: 256,
      relevance_score: 0.88,
      published_at: '2024-01-18T09:15:00Z',
    },
  ],

  weeklyStats: [
    { date: '2024-01-18', videos_added: 15, avg_relevance: 0.78 },
    { date: '2024-01-19', videos_added: 22, avg_relevance: 0.82 },
    { date: '2024-01-20', videos_added: 18, avg_relevance: 0.75 },
    { date: '2024-01-21', videos_added: 31, avg_relevance: 0.85 },
    { date: '2024-01-22', videos_added: 24, avg_relevance: 0.79 },
    { date: '2024-01-23', videos_added: 19, avg_relevance: 0.88 },
    { date: '2024-01-24', videos_added: 12, avg_relevance: 0.91 },
  ],

  categoryDistribution: [
    { category: 'Tutorials', count: 342, percentage: 40.4 },
    { category: 'Reviews', count: 156, percentage: 18.4 },
    { category: 'News & Updates', count: 98, percentage: 11.6 },
    { category: 'Comparisons', count: 87, percentage: 10.3 },
    { category: 'Live Streams', count: 65, percentage: 7.7 },
    { category: 'Short Tips', count: 54, percentage: 6.4 },
    { category: 'Other', count: 45, percentage: 5.3 },
  ],

  collectionLogs: [
    {
      id: 1,
      collection_date: '2024-01-24',
      status: 'completed',
      videos_found: 28,
      videos_added: 12,
      videos_rejected: 16,
      api_calls_used: 35,
      processing_time: 450000, // milliseconds
    },
    {
      id: 2,
      collection_date: '2024-01-23',
      status: 'completed',
      videos_found: 35,
      videos_added: 19,
      videos_rejected: 16,
      api_calls_used: 42,
      processing_time: 380000,
    },
    {
      id: 3,
      collection_date: '2024-01-22',
      status: 'completed',
      videos_found: 41,
      videos_added: 24,
      videos_rejected: 17,
      api_calls_used: 48,
      processing_time: 520000,
    },
  ],
};

export async function GET() {
  try {
    const collectorService = new VideoCollectorService();
    
    // Get real collection statistics
    const stats = await collectorService.getCollectionStats();
    
    // If no real data, fall back to mock data
    if (stats.totalVideos === 0) {
      return NextResponse.json({
        success: true,
        data: mockDashboardData,
        generated_at: new Date().toISOString(),
        source: 'mock',
      });
    }

    // Build real dashboard data
    const realDashboardData = {
      overview: {
        totalVideos: stats.totalVideos,
        newVideosToday: 0, // TODO: Calculate from database
        newVideosThisWeek: 0, // TODO: Calculate from database
        avgRelevanceScore: stats.avgRelevanceScore,
        totalChannels: stats.topChannels.length,
        lastCollectionRun: stats.lastCollection?.toISOString() || null,
        nextCollectionRun: null, // TODO: Calculate next scheduled run
      },
      
      // Use mock data for other sections until we have more real data
      recentVideos: mockDashboardData.recentVideos,
      topChannels: stats.topChannels.map(channel => ({
        channel_title: channel.channelTitle,
        video_count: channel.videoCount,
        avg_view_count: 0, // TODO: Calculate from database
        avg_relevance_score: 0, // TODO: Calculate from database
        subscriber_estimate: 0, // TODO: Get from channel data
      })),
      popularVideos: mockDashboardData.popularVideos,
      weeklyStats: mockDashboardData.weeklyStats,
      categoryDistribution: mockDashboardData.categoryDistribution,
      collectionLogs: mockDashboardData.collectionLogs,
    };
    
    return NextResponse.json({
      success: true,
      data: realDashboardData,
      stats: stats, // Include raw stats for debugging
      generated_at: new Date().toISOString(),
      source: 'database',
    });

  } catch (error) {
    console.error('Dashboard API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, parameters } = body;

    switch (action) {
      case 'trigger_collection':
        // TODO: Trigger immediate video collection
        console.log('Manual collection triggered with parameters:', parameters);
        return NextResponse.json({ 
          success: true, 
          message: 'Collection job started',
          job_id: `job_${Date.now()}`
        });

      case 'update_settings':
        // TODO: Update system settings
        console.log('Updating system settings:', parameters);
        return NextResponse.json({ 
          success: true, 
          message: 'Settings updated' 
        });

      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }

  } catch (error) {
    console.error('Dashboard action error:', error);
    return NextResponse.json(
      { error: 'Failed to process dashboard action' },
      { status: 500 }
    );
  }
}