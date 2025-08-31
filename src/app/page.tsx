import VideoGrid from '@/components/VideoGrid';
import Link from 'next/link';
import { BarChart3, Play, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 rounded-lg p-2">
                <Play className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Claude Code Hub</h1>
                <p className="text-sm text-gray-500">YouTube Video Collection</p>
              </div>
            </div>

            <nav className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                Dashboard
              </Link>
              <Link
                href="/api/collect"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Zap className="w-4 h-4" />
                Collect Now
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Discover the Latest Claude Code Content
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Stay up-to-date with the newest YouTube videos, tutorials, and discussions about Claude Code. 
              Our AI-powered system automatically curates and summarizes the most relevant content for developers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
                <div className="bg-blue-100 rounded-lg p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Auto Collection</h3>
                <p className="text-sm text-gray-600">
                  Videos are automatically collected daily using smart keyword matching and relevance scoring.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
                <div className="bg-green-100 rounded-lg p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">AI Summaries</h3>
                <p className="text-sm text-gray-600">
                  Each video gets an AI-generated summary to help you decide what to watch next.
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
                <div className="bg-purple-100 rounded-lg p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <Play className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Quality Filtered</h3>
                <p className="text-sm text-gray-600">
                  Only the most relevant and high-quality content makes it to your feed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <VideoGrid />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-600 rounded-lg p-2">
                  <Play className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-gray-900">Claude Code Hub</span>
              </div>
              <p className="text-gray-600 mb-4">
                Your one-stop destination for Claude Code related YouTube content. 
                Automatically curated, AI-summarized, and quality-filtered for developers.
              </p>
              <p className="text-sm text-gray-500">
                Built with Next.js, powered by YouTube Data API and Claude AI.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Daily Video Collection</li>
                <li>AI-Powered Summaries</li>
                <li>Relevance Scoring</li>
                <li>Advanced Filtering</li>
                <li>Analytics Dashboard</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Links</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link href="/dashboard" className="hover:text-blue-600">Dashboard</Link>
                </li>
                <li>
                  <a href="https://claude.ai/code" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                    Claude Code
                  </a>
                </li>
                <li>
                  <a href="https://docs.anthropic.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-500">
              © 2024 Claude Code Hub. Built for the developer community.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
