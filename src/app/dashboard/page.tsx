'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Play, 
  BarChart3, 
  Users, 
  Eye, 
  Clock,
  TrendingUp,
  Calendar,
  Zap,
  ArrowLeft,
  RefreshCw,
  ChevronRight
} from 'lucide-react';

interface DashboardData {
  overview: {
    totalVideos: number;
    newVideosToday: number;
    newVideosThisWeek: number;
    avgRelevanceScore: number;
    totalChannels: number;
    lastCollectionRun: string;
    nextCollectionRun: string;
  };
  recentVideos: Array<{
    id: number;
    title: string;
    channel_title: string;
    published_at: string;
    view_count: number;
    relevance_score: number;
    thumbnail_url: string;
  }>;
  topChannels: Array<{
    channel_title: string;
    video_count: number;
    avg_view_count: number;
    avg_relevance_score: number;
    subscriber_estimate: number;
  }>;
  popularVideos: Array<{
    id: number;
    title: string;
    channel_title: string;
    view_count: number;
    like_count: number;
    comment_count: number;
    relevance_score: number;
    published_at: string;
  }>;
  weeklyStats: Array<{
    date: string;
    videos_added: number;
    avg_relevance: number;
  }>;
  categoryDistribution: Array<{
    category: string;
    count: number;
    percentage: number;
  }>;
  collectionLogs: Array<{
    id: number;
    collection_date: string;
    status: string;
    videos_found: number;
    videos_added: number;
    videos_rejected: number;
    api_calls_used: number;
    processing_time: number;
  }>;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/dashboard');
      const result = await response.json();
      setData(result.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const triggerCollection = async () => {
    setRefreshing(true);
    try {
      const response = await fetch('/api/dashboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action: 'trigger_collection',
          parameters: { immediate: true }
        }),
      });
      
      if (response.ok) {
        // Refresh data after a delay
        setTimeout(fetchDashboardData, 2000);
      }
    } catch (error) {
      console.error('Failed to trigger collection:', error);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Failed to load dashboard data</p>
          <button 
            onClick={fetchDashboardData}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link 
                href="/"
                className="flex items-center gap-2 text-gray-500 hover:text-gray-700"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Videos
              </Link>
              
              <div className="h-6 border-l border-gray-300"></div>
              
              <div className="flex items-center gap-3">
                <div className="bg-blue-600 rounded-lg p-2">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Analytics Dashboard</h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => fetchDashboardData()}
                disabled={refreshing}
                className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              
              <button
                onClick={triggerCollection}
                disabled={refreshing}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                Collect Now
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="bg-blue-100 rounded-lg p-3">
                <Play className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Videos</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(data.overview.totalVideos)}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-600">+{data.overview.newVideosToday}</span>
              <span className="text-gray-500 ml-2">today</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="bg-green-100 rounded-lg p-3">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">This Week</p>
                <p className="text-2xl font-bold text-gray-900">{data.overview.newVideosThisWeek}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-500">new videos added</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="bg-purple-100 rounded-lg p-3">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Channels</p>
                <p className="text-2xl font-bold text-gray-900">{data.overview.totalChannels}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-500">unique sources</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="bg-orange-100 rounded-lg p-3">
                <BarChart3 className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Relevance</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.round(data.overview.avgRelevanceScore * 100)}%
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-500">quality score</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Videos */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Recent Videos</h3>
                <p className="text-sm text-gray-600">Latest additions to the collection</p>
              </div>
              <div className="divide-y divide-gray-200">
                {data.recentVideos.map((video) => (
                  <div key={video.id} className="p-4 hover:bg-gray-50">
                    <div className="flex gap-3">
                      <Image
                        src={video.thumbnail_url}
                        alt={video.title}
                        width={80}
                        height={60}
                        className="rounded flex-shrink-0"
                        unoptimized
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                          {video.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                          <span>{video.channel_title}</span>
                          <span>•</span>
                          <span>{formatDate(video.published_at)}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            <span className="text-xs text-gray-500">{formatNumber(video.view_count)}</span>
                          </div>
                          <div className="text-xs">
                            <span className={`px-2 py-1 rounded ${
                              video.relevance_score >= 0.8 
                                ? 'bg-green-100 text-green-700' 
                                : video.relevance_score >= 0.6
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {Math.round(video.relevance_score * 100)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-gray-200">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                >
                  View all videos
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Top Channels */}
          <div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Top Channels</h3>
                <p className="text-sm text-gray-600">Most active content creators</p>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {data.topChannels.slice(0, 5).map((channel, index) => (
                    <div key={channel.channel_title} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{channel.channel_title}</p>
                          <p className="text-xs text-gray-500">{formatNumber(channel.subscriber_estimate)} subscribers</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{channel.video_count}</p>
                        <p className="text-xs text-gray-500">videos</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Collection Status */}
            <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Collection Status</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Last Run</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatDate(data.overview.lastCollectionRun)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Next Run</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatDate(data.overview.nextCollectionRun)}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <div className="text-xs text-gray-500 mb-2">Recent Collection Logs</div>
                  {data.collectionLogs.slice(0, 3).map((log) => (
                    <div key={log.id} className="flex items-center justify-between py-1">
                      <span className="text-xs text-gray-600">{log.collection_date}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-600">+{log.videos_added}</span>
                        <div className={`w-2 h-2 rounded-full ${
                          log.status === 'completed' ? 'bg-green-400' : 'bg-red-400'
                        }`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Chart Placeholder */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Weekly Activity</h3>
            <p className="text-sm text-gray-600">Videos collected over the past week</p>
          </div>
          <div className="p-6">
            <div className="h-64 flex items-end gap-4">
              {data.weeklyStats.map((stat, index) => (
                <div key={stat.date} className="flex-1 flex flex-col items-center">
                  <div 
                    className="bg-blue-500 rounded-t w-full"
                    style={{ 
                      height: `${(stat.videos_added / Math.max(...data.weeklyStats.map(s => s.videos_added))) * 200}px`,
                      minHeight: '4px'
                    }}
                  ></div>
                  <div className="mt-2 text-center">
                    <p className="text-xs font-medium text-gray-900">{stat.videos_added}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(stat.date).toLocaleDateString('ko-KR', { weekday: 'short' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}