module.exports = [
"[project]/.next-internal/server/app/api/videos/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/lib/storage.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fileStorage",
    ()=>fileStorage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
class FileStorage {
    dataDir;
    videosFile;
    constructor(){
        this.dataDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data');
        this.videosFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(this.dataDir, 'videos.json');
    }
    async ensureDataDir() {
        try {
            await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].mkdir(this.dataDir, {
                recursive: true
            });
        } catch (error) {
        // Directory already exists or other error
        }
    }
    async loadVideos() {
        try {
            await this.ensureDataDir();
            const data = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(this.videosFile, 'utf-8');
            const videos = JSON.parse(data);
            // Parse dates back from JSON
            return videos.map((video)=>({
                    ...video,
                    publishedAt: new Date(video.publishedAt),
                    createdAt: new Date(video.createdAt),
                    updatedAt: new Date(video.updatedAt)
                }));
        } catch (error) {
            // File doesn't exist or is corrupted, return empty array
            return [];
        }
    }
    async saveVideos(videos) {
        await this.ensureDataDir();
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(this.videosFile, JSON.stringify(videos, null, 2));
    }
    async saveVideo(video, qualityScore) {
        const videos = await this.loadVideos();
        // Check if video already exists
        const existingIndex = videos.findIndex((v)=>v.youtubeId === video.id);
        if (existingIndex >= 0) {
            console.log(`⏭️  Video already exists: "${video.title.substring(0, 50)}..."`);
            return false;
        }
        // Create new video record
        const newVideo = {
            id: videos.length > 0 ? Math.max(...videos.map((v)=>v.id)) + 1 : 1,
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
            updatedAt: new Date()
        };
        videos.push(newVideo);
        await this.saveVideos(videos);
        console.log(`✅ Saved video: "${video.title.substring(0, 50)}..." (ID: ${newVideo.id}, Score: ${video.relevanceScore.toFixed(2)})`);
        return true;
    }
    async getVideos(options) {
        let videos = await this.loadVideos();
        // Filter by status
        if (options?.status) {
            videos = videos.filter((v)=>v.status === options.status);
        }
        // Filter by search
        if (options?.search) {
            const searchLower = options.search.toLowerCase();
            videos = videos.filter((v)=>v.title.toLowerCase().includes(searchLower) || v.channelTitle.toLowerCase().includes(searchLower) || v.description.toLowerCase().includes(searchLower));
        }
        const total = videos.length;
        // Sort videos
        if (options?.sortBy) {
            videos.sort((a, b)=>{
                const aValue = a[options.sortBy];
                const bValue = b[options.sortBy];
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
        return {
            videos,
            total
        };
    }
    async getStats() {
        const videos = await this.loadVideos();
        if (videos.length === 0) {
            return {
                totalVideos: 0,
                lastCollection: null,
                avgRelevanceScore: 0,
                topChannels: []
            };
        }
        // Calculate average relevance score
        const avgRelevanceScore = videos.reduce((sum, v)=>sum + v.relevanceScore, 0) / videos.length;
        // Get last collection date (most recent video creation)
        const lastCollection = videos.length > 0 ? videos.reduce((latest, v)=>v.createdAt > latest ? v.createdAt : latest, videos[0].createdAt) : null;
        // Get top channels
        const channelCounts = {};
        videos.forEach((v)=>{
            channelCounts[v.channelTitle] = (channelCounts[v.channelTitle] || 0) + 1;
        });
        const topChannels = Object.entries(channelCounts).map(([channelTitle, videoCount])=>({
                channelTitle,
                videoCount
            })).sort((a, b)=>b.videoCount - a.videoCount).slice(0, 5);
        return {
            totalVideos: videos.length,
            lastCollection,
            avgRelevanceScore,
            topChannels
        };
    }
    async getVideoById(id) {
        const videos = await this.loadVideos();
        return videos.find((v)=>v.id === id) || null;
    }
    async getVideoByYouTubeId(youtubeId) {
        const videos = await this.loadVideos();
        return videos.find((v)=>v.youtubeId === youtubeId) || null;
    }
    async updateVideoStatus(id, status) {
        const videos = await this.loadVideos();
        const video = videos.find((v)=>v.id === id);
        if (!video) return false;
        video.status = status;
        video.updatedAt = new Date();
        await this.saveVideos(videos);
        return true;
    }
}
const fileStorage = new FileStorage();
}),
"[project]/src/app/api/videos/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/storage.ts [app-route] (ecmascript)");
;
;
// Mock data for development - realistic Claude Code related content (fallback)
const mockVideos = [
    {
        id: 1,
        youtube_id: 'claude-code-intro',
        title: 'Claude Code CLI: Complete Installation and Setup Guide 2024',
        description: 'Learn how to install and configure Claude Code CLI from Anthropic. This comprehensive tutorial covers installation on Windows, Mac, and Linux, basic configuration, and your first AI-powered development workflow.',
        thumbnail_url: 'https://img.youtube.com/vi/claude-code-intro/maxresdefault.jpg',
        channel_id: 'UC_AnthropicAI',
        channel_title: 'Anthropic AI',
        published_at: '2024-01-15T10:00:00Z',
        duration: 'PT18M45S',
        view_count: 45200,
        like_count: 1892,
        comment_count: 256,
        tags: [
            'claude-code',
            'cli',
            'tutorial',
            'anthropic',
            'ai-development'
        ],
        ai_summary: 'Comprehensive installation guide for Claude Code CLI covering all major platforms and initial setup procedures.',
        relevance_score: 0.98,
        quality_score: 0.95,
        status: 'approved',
        created_at: '2024-01-15T10:30:00Z'
    },
    {
        id: 2,
        youtube_id: 'claude-code-advanced',
        title: 'Advanced Claude Code Workflows for Professional Developers',
        description: 'Master advanced Claude Code techniques including custom prompts, project templates, integration with VS Code, and team collaboration features. Perfect for experienced developers.',
        thumbnail_url: 'https://img.youtube.com/vi/claude-code-advanced/maxresdefault.jpg',
        channel_id: 'UC_DevMastery',
        channel_title: 'Dev Mastery',
        published_at: '2024-01-22T14:30:00Z',
        duration: 'PT28M12S',
        view_count: 32100,
        like_count: 1204,
        comment_count: 189,
        tags: [
            'claude-code',
            'advanced',
            'professional',
            'workflow',
            'vscode'
        ],
        ai_summary: 'Deep dive into professional Claude Code usage patterns, custom configurations, and enterprise integration strategies.',
        relevance_score: 0.96,
        quality_score: 0.91,
        status: 'approved',
        created_at: '2024-01-22T15:00:00Z'
    },
    {
        id: 3,
        youtube_id: 'claude-cli-commands',
        title: 'Essential Claude CLI Commands Every Developer Should Know',
        description: 'Complete reference guide to Claude CLI commands. Learn the most useful commands for code generation, debugging, refactoring, and documentation with practical examples.',
        thumbnail_url: 'https://img.youtube.com/vi/claude-cli-commands/maxresdefault.jpg',
        channel_id: 'UC_CodeTutorials',
        channel_title: 'Code Tutorials',
        published_at: '2024-01-25T09:15:00Z',
        duration: 'PT16M33S',
        view_count: 28900,
        like_count: 987,
        comment_count: 143,
        tags: [
            'claude-cli',
            'commands',
            'reference',
            'development'
        ],
        ai_summary: 'Practical guide to the most important Claude CLI commands with real-world usage examples and best practices.',
        relevance_score: 0.94,
        quality_score: 0.87,
        status: 'approved',
        created_at: '2024-01-25T09:45:00Z'
    },
    {
        id: 4,
        youtube_id: 'claude-code-python',
        title: 'Building Python Projects with Claude Code: Step-by-Step Tutorial',
        description: 'Learn how to use Claude Code for Python development. Covers project setup, code generation, testing, debugging, and deployment using Claude CLI.',
        thumbnail_url: 'https://img.youtube.com/vi/claude-code-python/maxresdefault.jpg',
        channel_id: 'UC_PythonAI',
        channel_title: 'Python & AI',
        published_at: '2024-01-28T11:20:00Z',
        duration: 'PT24M18S',
        view_count: 19400,
        like_count: 756,
        comment_count: 102,
        tags: [
            'claude-code',
            'python',
            'tutorial',
            'development'
        ],
        ai_summary: 'Complete Python development workflow using Claude Code, from project initialization to deployment.',
        relevance_score: 0.92,
        quality_score: 0.84,
        status: 'approved',
        created_at: '2024-01-28T11:50:00Z'
    },
    {
        id: 5,
        youtube_id: 'claude-code-vscode',
        title: 'Claude Code + VS Code Integration: The Ultimate Developer Setup',
        description: 'Maximize your productivity by integrating Claude Code with Visual Studio Code. Learn about extensions, custom shortcuts, and seamless AI-powered coding workflows.',
        thumbnail_url: 'https://img.youtube.com/vi/claude-code-vscode/maxresdefault.jpg',
        channel_id: 'UC_VSCodeTips',
        channel_title: 'VS Code Tips',
        published_at: '2024-02-01T16:45:00Z',
        duration: 'PT21M07S',
        view_count: 41200,
        like_count: 1456,
        comment_count: 234,
        tags: [
            'claude-code',
            'vscode',
            'integration',
            'productivity'
        ],
        ai_summary: 'Comprehensive guide to integrating Claude Code with VS Code for optimal development experience.',
        relevance_score: 0.93,
        quality_score: 0.89,
        status: 'approved',
        created_at: '2024-02-01T17:15:00Z'
    }
];
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '12');
        const status = searchParams.get('status') || 'approved';
        const search = searchParams.get('search') || '';
        const sortBy = searchParams.get('sortBy') || 'publishedAt';
        const sortOrder = searchParams.get('sortOrder') || 'desc';
        // Map sortBy field names to match storage field names
        let storageSortBy = sortBy;
        if (sortBy === 'published_at') storageSortBy = 'publishedAt';
        else if (sortBy === 'created_at') storageSortBy = 'createdAt';
        else if (sortBy === 'relevance_score') storageSortBy = 'relevanceScore';
        else if (sortBy === 'view_count') storageSortBy = 'viewCount';
        // Fetch videos from file storage
        const { videos: storageVideos, total } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fileStorage"].getVideos({
            status,
            search: search || undefined,
            sortBy: storageSortBy,
            sortOrder,
            skip: (page - 1) * limit,
            take: limit
        });
        // Transform storage result to match frontend expectations
        const videos = storageVideos.map((video)=>({
                id: video.id,
                youtube_id: video.youtubeId,
                title: video.title,
                description: video.description,
                thumbnail_url: video.thumbnailUrl,
                channel_id: video.channelId,
                channel_title: video.channelTitle,
                published_at: video.publishedAt.toISOString(),
                duration: video.duration,
                view_count: video.viewCount,
                like_count: video.likeCount,
                comment_count: video.commentCount,
                tags: video.tags,
                category_id: video.categoryId,
                language: video.language,
                ai_summary: video.aiSummary,
                relevance_score: video.relevanceScore,
                quality_score: video.qualityScore,
                status: video.status,
                created_at: video.createdAt.toISOString(),
                updated_at: video.updatedAt.toISOString()
            }));
        // If no videos found in storage, fall back to mock data
        const finalVideos = videos.length > 0 ? videos : mockVideos.filter((video)=>{
            const matchesStatus = video.status === status;
            const matchesSearch = search === '' || video.title.toLowerCase().includes(search.toLowerCase()) || video.channel_title.toLowerCase().includes(search.toLowerCase());
            return matchesStatus && matchesSearch;
        }).slice((page - 1) * limit, page * limit);
        const finalTotal = videos.length > 0 ? total : mockVideos.length;
        const response = {
            videos: finalVideos,
            pagination: {
                page,
                limit,
                total: finalTotal,
                totalPages: Math.ceil(finalTotal / limit),
                hasNext: page * limit < finalTotal,
                hasPrev: page > 1
            },
            filters: {
                status,
                search,
                sortBy,
                sortOrder
            },
            source: videos.length > 0 ? 'storage' : 'mock'
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response);
    } catch (error) {
        console.error('Videos API error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch videos'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { youtube_id, action } = body;
        if (!youtube_id || !action) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing required fields: youtube_id, action'
            }, {
                status: 400
            });
        }
        // Handle video actions (approve, reject, favorite)
        switch(action){
            case 'approve':
                // TODO: Update video status in database
                console.log(`Approving video: ${youtube_id}`);
                break;
            case 'reject':
                // TODO: Update video status in database
                console.log(`Rejecting video: ${youtube_id}`);
                break;
            case 'favorite':
                // TODO: Add to user favorites
                console.log(`Adding to favorites: ${youtube_id}`);
                break;
            default:
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'Invalid action'
                }, {
                    status: 400
                });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            action,
            youtube_id
        });
    } catch (error) {
        console.error('Video action API error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to process video action'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__baf4702c._.js.map