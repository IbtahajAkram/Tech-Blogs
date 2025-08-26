import Hero from "../components/Hero"
import FeaturedPosts from "../components/FeaturedPosts"
import Newsletter from "../components/Newsletter"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedPosts />
      <Newsletter />
    </div>
  )
}
