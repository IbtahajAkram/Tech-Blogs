import ContactHero from "../../components/ContactHero"
import ContactForm from "../../components/ContactForm"
import ContactInfo from "../../components/ContactInfo"
import ContactFAQ from "../../components/ContactFAQ"

export const metadata = {
  title: "Contact Us - TechBlog",
  description: "Get in touch with our team. We'd love to hear from you and answer any questions you might have.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <ContactHero />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        <ContactForm />
        <ContactInfo />
      </div>
      <ContactFAQ />
    </div>
  )
}
