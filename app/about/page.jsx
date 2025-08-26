import AboutHero from "../../components/AboutHero"
import AboutStory from "../../components/AboutStory"
import TeamSection from "../../components/TeamSection"
import AboutStats from "../../components/AboutStats"
import AboutValues from "../../components/AboutValues"

export const metadata = {
  title: "About Us - TechBlog",
  description:
    "Learn about our mission to share knowledge and insights about the latest technology trends and web development practices.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <AboutHero />
      <AboutStory />
      <AboutStats />
      <AboutValues />
      <TeamSection />
    </div>
  )
}
