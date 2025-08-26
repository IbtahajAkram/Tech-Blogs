"use client"
import { useState } from "react"

export default function ContactFAQ() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const faqs = [
    {
      question: "How quickly do you respond to messages?",
      answer:
        "We typically respond to all inquiries within 24 hours during business days. For urgent technical issues, we aim to respond within 4-6 hours.",
    },
    {
      question: "Can I submit a guest post for your blog?",
      answer:
        "Yes! We welcome guest contributions from experienced developers and tech professionals. Please use the 'Guest Post' inquiry type in the contact form and include your article proposal and writing samples.",
    },
    {
      question: "Do you offer technical consulting services?",
      answer:
        "While our primary focus is on creating educational content, we do offer limited consulting services for complex technical projects. Contact us with your specific requirements for more information.",
    },
    {
      question: "How can I suggest topics for future articles?",
      answer:
        "We love hearing from our community! Use the 'Feedback' inquiry type to suggest article topics, or reach out to us on social media. We review all suggestions and prioritize based on community interest.",
    },
    {
      question: "Can I republish your articles on my website?",
      answer:
        "Our articles are protected by copyright, but we're open to syndication partnerships. Please contact us with details about your website and audience, and we'll discuss potential collaboration opportunities.",
    },
    {
      question: "Do you provide code review services?",
      answer:
        "We don't offer individual code review services, but we do create content around common coding issues and best practices. Consider submitting your question as a potential article topic!",
    },
  ]

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">
            Quick answers to common questions. Can't find what you're looking for? Contact us!
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                <div
                  className={`flex-shrink-0 transform transition-transform duration-200 ${
                    openFAQ === index ? "rotate-180" : ""
                  }`}
                >
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openFAQ === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Still have questions? We're here to help!</p>
          <a
            href="#contact-form"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Contact Us
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
