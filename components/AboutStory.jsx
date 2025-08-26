import Image from "next/image"
import aboutImg from "../assets/blog22.jpg"
export default function AboutStory() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">Our Story</h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                TechBlog was born from a simple idea: technology should be accessible to everyone. What started as a
                small group of developers sharing their experiences has grown into a thriving community of tech
                enthusiasts, learners, and experts.
              </p>
              <p>
                In 2020, we noticed a gap in the tech content landscape. While there were plenty of advanced tutorials
                and basic introductions, there wasn't enough content that bridged the gap between beginner and expert
                level knowledge.
              </p>
              <p>
                Today, we're proud to serve thousands of developers worldwide with in-depth articles, practical
                tutorials, and insights into the latest technology trends. Our content is written by industry
                professionals who understand the challenges of modern development.
              </p>
            </div>
          </div>

          <div className="animate-fade-in-up h-[444px]" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <Image
                src={aboutImg}
                alt="Our team working together"
                className="rounded-2xl h-[444px] w-full shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600 rounded-2xl flex items-center justify-center transform rotate-12">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
