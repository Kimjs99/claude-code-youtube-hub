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
"[project]/src/app/api/videos/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
// Mock data for development - realistic Claude Code related content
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
        const sortBy = searchParams.get('sortBy') || 'published_at';
        const sortOrder = searchParams.get('sortOrder') || 'desc';
        // Filter videos based on parameters
        let filteredVideos = mockVideos.filter((video)=>{
            const matchesStatus = video.status === status;
            const matchesSearch = search === '' || video.title.toLowerCase().includes(search.toLowerCase()) || video.channel_title.toLowerCase().includes(search.toLowerCase());
            return matchesStatus && matchesSearch;
        });
        // Sort videos
        filteredVideos.sort((a, b)=>{
            let aValue = a[sortBy];
            let bValue = b[sortBy];
            // Handle date sorting
            if (sortBy === 'published_at' || sortBy === 'created_at') {
                aValue = new Date(aValue).getTime();
                bValue = new Date(bValue).getTime();
            }
            if (sortOrder === 'desc') {
                return bValue > aValue ? 1 : -1;
            } else {
                return aValue > bValue ? 1 : -1;
            }
        });
        // Paginate results
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedVideos = filteredVideos.slice(startIndex, endIndex);
        const response = {
            videos: paginatedVideos,
            pagination: {
                page,
                limit,
                total: filteredVideos.length,
                totalPages: Math.ceil(filteredVideos.length / limit),
                hasNext: endIndex < filteredVideos.length,
                hasPrev: page > 1
            },
            filters: {
                status,
                search,
                sortBy,
                sortOrder
            }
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

//# sourceMappingURL=%5Broot-of-the-server%5D__600f2f2f._.js.map