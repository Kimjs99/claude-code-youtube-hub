'use client';

import Image from 'next/image';
import Link from 'next/link';
import { formatDistance } from 'date-fns';
import { Play, Eye, ThumbsUp, MessageCircle, Star, Clock } from 'lucide-react';

interface VideoCardProps {
  video: {
    id: number;
    youtube_id: string;
    title: string;
    description: string;
    thumbnail_url: string;
    channel_title: string;
    published_at: string;
    duration?: string;
    view_count?: number;
    like_count?: number;
    comment_count?: number;
    ai_summary?: string;
    relevance_score: number;
    quality_score?: number;
  };
  onFavorite?: (videoId: string) => void;
  showActions?: boolean;
}

export default function VideoCard({ video, onFavorite, showActions = true }: VideoCardProps) {
  const formatDuration = (duration?: string) => {
    if (!duration) return '';
    // Parse ISO 8601 duration (PT15M30S -> 15:30)
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return '';
    
    const hours = match[1] ? parseInt(match[1]) : 0;
    const minutes = match[2] ? parseInt(match[2]) : 0;
    const seconds = match[3] ? parseInt(match[3]) : 0;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const formatNumber = (num?: number) => {
    if (!num) return '0';
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getRelevanceColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600 bg-green-50';
    if (score >= 0.6) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const timeAgo = formatDistance(new Date(video.published_at), new Date(), { 
    addSuffix: true 
  });

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Thumbnail with play overlay */}
      <div className="relative group">
        <Image
          src={video.thumbnail_url}
          alt={video.title}
          width={320}
          height={180}
          className="w-full h-48 object-cover rounded-t-lg"
          unoptimized // For YouTube thumbnails
        />
        
        {/* Duration badge */}
        {video.duration && (
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDuration(video.duration)}
          </div>
        )}

        {/* Play overlay */}
        <Link
          href={`https://www.youtube.com/watch?v=${video.youtube_id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200"
        >
          <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        </Link>

        {/* Relevance score badge */}
        <div className={`absolute top-2 left-2 px-2 py-1 rounded text-xs font-medium ${getRelevanceColor(video.relevance_score)}`}>
          {Math.round(video.relevance_score * 100)}% relevant
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2 text-sm leading-tight">
          {video.title}
        </h3>

        {/* Channel and date */}
        <div className="text-sm text-gray-600 mb-2">
          <span className="font-medium">{video.channel_title}</span>
          <span className="mx-2">•</span>
          <span>{timeAgo}</span>
        </div>

        {/* AI Summary */}
        {video.ai_summary && (
          <p className="text-sm text-gray-700 line-clamp-2 mb-3 italic">
            {video.ai_summary}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
          {video.view_count && (
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {formatNumber(video.view_count)}
            </div>
          )}
          {video.like_count && (
            <div className="flex items-center gap-1">
              <ThumbsUp className="w-3 h-3" />
              {formatNumber(video.like_count)}
            </div>
          )}
          {video.comment_count && (
            <div className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3" />
              {formatNumber(video.comment_count)}
            </div>
          )}
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex items-center justify-between">
            <Link
              href={`https://www.youtube.com/watch?v=${video.youtube_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-xs font-medium transition-colors duration-200 flex items-center gap-1"
            >
              <Play className="w-3 h-3" />
              Watch
            </Link>
            
            {onFavorite && (
              <button
                onClick={() => onFavorite(video.youtube_id)}
                className="text-gray-400 hover:text-yellow-500 transition-colors duration-200"
                title="Add to favorites"
              >
                <Star className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}