-- Claude Code YouTube Hub Database Schema

-- Videos table - stores YouTube video information
CREATE TABLE videos (
    id SERIAL PRIMARY KEY,
    youtube_id VARCHAR(20) UNIQUE NOT NULL, -- YouTube video ID
    title TEXT NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    channel_id VARCHAR(30) NOT NULL,
    channel_title VARCHAR(255) NOT NULL,
    published_at TIMESTAMP NOT NULL,
    duration VARCHAR(10), -- ISO 8601 duration format
    view_count BIGINT DEFAULT 0,
    like_count BIGINT DEFAULT 0,
    comment_count BIGINT DEFAULT 0,
    tags TEXT[], -- PostgreSQL array of tags
    category_id INTEGER,
    language VARCHAR(10) DEFAULT 'en',
    ai_summary TEXT, -- AI-generated summary
    relevance_score DECIMAL(3,2) DEFAULT 0.00, -- 0.00-1.00 relevance score
    quality_score DECIMAL(3,2) DEFAULT 0.00, -- 0.00-1.00 quality score
    status VARCHAR(20) DEFAULT 'pending', -- pending, approved, rejected
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Channels table - stores YouTube channel information  
CREATE TABLE channels (
    id SERIAL PRIMARY KEY,
    youtube_id VARCHAR(30) UNIQUE NOT NULL, -- YouTube channel ID
    title VARCHAR(255) NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    subscriber_count BIGINT DEFAULT 0,
    video_count BIGINT DEFAULT 0,
    view_count BIGINT DEFAULT 0,
    country VARCHAR(5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Search keywords table - manages search terms for video collection
CREATE TABLE search_keywords (
    id SERIAL PRIMARY KEY,
    keyword VARCHAR(255) NOT NULL,
    priority INTEGER DEFAULT 1, -- 1=high, 2=medium, 3=low
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User favorites table - stores user favorite videos
CREATE TABLE user_favorites (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL, -- Can be session ID or user ID
    video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, video_id)
);

-- Video analytics table - tracks video performance metrics
CREATE TABLE video_analytics (
    id SERIAL PRIMARY KEY,
    video_id INTEGER REFERENCES videos(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    view_count BIGINT DEFAULT 0,
    like_count BIGINT DEFAULT 0,
    comment_count BIGINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(video_id, date)
);

-- Collection logs table - tracks video collection activities
CREATE TABLE collection_logs (
    id SERIAL PRIMARY KEY,
    collection_date DATE NOT NULL,
    keyword VARCHAR(255),
    videos_found INTEGER DEFAULT 0,
    videos_added INTEGER DEFAULT 0,
    videos_rejected INTEGER DEFAULT 0,
    api_calls_used INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'running', -- running, completed, failed
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- System settings table - stores application configuration
CREATE TABLE system_settings (
    id SERIAL PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default search keywords
INSERT INTO search_keywords (keyword, priority) VALUES 
    ('Claude Code', 1),
    ('Anthropic Claude Code', 1),
    ('Claude CLI', 1),
    ('Claude Code tutorial', 2),
    ('Claude Code guide', 2),
    ('Anthropic CLI', 2),
    ('Claude developer tools', 3),
    ('Claude AI coding', 3);

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value, description) VALUES
    ('collection_enabled', 'true', 'Enable/disable automatic video collection'),
    ('collection_interval', '24', 'Hours between collection runs'),
    ('max_results_per_keyword', '20', 'Maximum results per keyword search'),
    ('min_relevance_score', '0.3', 'Minimum relevance score for approval'),
    ('enable_ai_summary', 'true', 'Enable AI summary generation'),
    ('youtube_api_quota_limit', '10000', 'Daily YouTube API quota limit');

-- Create indexes for better query performance
CREATE INDEX idx_videos_youtube_id ON videos(youtube_id);
CREATE INDEX idx_videos_channel_id ON videos(channel_id);
CREATE INDEX idx_videos_published_at ON videos(published_at DESC);
CREATE INDEX idx_videos_status ON videos(status);
CREATE INDEX idx_videos_relevance_score ON videos(relevance_score DESC);
CREATE INDEX idx_channels_youtube_id ON channels(youtube_id);
CREATE INDEX idx_user_favorites_user_id ON user_favorites(user_id);
CREATE INDEX idx_video_analytics_video_id ON video_analytics(video_id);
CREATE INDEX idx_video_analytics_date ON video_analytics(date DESC);
CREATE INDEX idx_collection_logs_date ON collection_logs(collection_date DESC);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
CREATE TRIGGER update_videos_updated_at BEFORE UPDATE ON videos 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_channels_updated_at BEFORE UPDATE ON channels 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_system_settings_updated_at BEFORE UPDATE ON system_settings 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();