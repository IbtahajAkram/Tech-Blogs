"use client"
import Image from "next/image"
import { useState } from "react"

export default function BlogPost({ post }) {
  const [isSharing, setIsSharing] = useState(false)

  const handleShare = async (platform) => {
    const url = window.location.href
    const title = post.title
const img = post.image;
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    }

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], "_blank", "width=600,height=400")
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setIsSharing(true)
      setTimeout(() => setIsSharing(false), 2000)
    } catch (err) {
      console.error("Failed to copy: ", err)
    }
  }

  return (
    <article className="bg-white">
      {/* Hero Section */}
      <div className="relative h-[424px] bg-gradient-to-r from-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mr-4">
                  {post.category}
                </span>
                <span className="text-blue-200">{post.readTime}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">{post.title}</h1>

              <div className="flex items-center text-blue-200">
                <span>By {post.author}</span>
                <span className="mx-3">•</span>
                <span>{post.date}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
  <div className="flex flex-col lg:flex-row gap-12">
    {/* Main Content */}
    <div className="flex-1">
      <div
        className="prose prose-lg max-w-none 
        prose-headings:text-gray-900 
        prose-p:text-gray-700 prose-p:leading-relaxed 
        prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline 
        prose-strong:text-gray-900 prose-ul:text-gray-700 prose-li:text-gray-700
        animate-fade-in"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Tags */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">✨ Tags</h3>
        <div className="flex flex-wrap gap-3">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 text-sm rounded-full 
              bg-gradient-to-r from-blue-500/10 to-purple-500/10 
              text-gray-700 border border-blue-200/40 
              hover:from-blue-500/20 hover:to-purple-500/20 
              hover:text-blue-700 hover:scale-105 
              transition-all duration-300 cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Author Bio */}
      <div className="mt-12 p-6 rounded-2xl 
        bg-white/10 backdrop-blur-md border border-white/20 shadow-xl 
        hover:shadow-2xl transition-all duration-300">
        <div className="flex items-start space-x-5">
          <img
            src={post.authorImage || "/placeholder.svg"}
            alt={post.author}
            className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-500/20"
          />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              About {post.author}
            </h3>
            <p className="text-gray-600 leading-relaxed">{post.authorBio}</p>
          </div>
        </div>
      </div>
    </div>

    {/* Sidebar */}
    <aside className="lg:w-80">
      <div className="sticky top-24 space-y-8">
        {/* Share */}
        <div className="p-6 rounded-2xl 
          bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg 
          hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            🚀 Share this article
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => handleShare("twitter")}
              className="w-full flex items-center justify-center space-x-3 
              bg-blue-500 text-white px-4 py-3 rounded-lg 
              hover:bg-blue-600 hover:scale-[1.02] transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775..."></path>
              </svg>
              <span>Twitter</span>
            </button>

            <button
              onClick={() => handleShare("facebook")}
              className="w-full flex items-center justify-center space-x-3 
              bg-blue-700 text-white px-4 py-3 rounded-lg 
              hover:bg-blue-800 hover:scale-[1.02] transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12..."></path>
              </svg>
              <span>Facebook</span>
            </button>

            <button
              onClick={() => handleShare("linkedin")}
              className="w-full flex items-center justify-center space-x-3 
              bg-blue-800 text-white px-4 py-3 rounded-lg 
              hover:bg-blue-900 hover:scale-[1.02] transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328..."></path>
              </svg>
              <span>LinkedIn</span>
            </button>

            <button
              onClick={copyToClipboard}
              className={`w-full flex items-center justify-center space-x-3 px-4 py-3 rounded-lg 
                transition-all duration-200 ${
                  isSharing
                    ? "bg-green-500 text-white scale-[1.02]"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-[1.02]"
                }`}
            >
              {isSharing ? "✅ Copied!" : "📋 Copy Link"}
            </button>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="p-6 rounded-2xl 
          bg-white/10 backdrop-blur-md border border-white/20 shadow-lg 
          hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📑 Table of Contents</h3>
          <nav className="space-y-2">
            <a href="#ai-powered" className="block text-blue-600 hover:text-blue-800 hover:translate-x-1 transition-all duration-200">AI-Powered Development Tools</a>
            <a href="#edge-computing" className="block text-blue-600 hover:text-blue-800 hover:translate-x-1 transition-all duration-200">The Rise of Edge Computing</a>
            <a href="#webassembly" className="block text-blue-600 hover:text-blue-800 hover:translate-x-1 transition-all duration-200">WebAssembly Goes Mainstream</a>
            <a href="#pwa-evolution" className="block text-blue-600 hover:text-blue-800 hover:translate-x-1 transition-all duration-200">Progressive Web Apps Evolution</a>
          </nav>
        </div>
      </div>
    </aside>
  </div>
</div>

    </article>
  )
}
