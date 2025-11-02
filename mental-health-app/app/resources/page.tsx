"use client"

import Link from 'next/link'
import { useState } from 'react'

interface Resource {
  id: number
  title: string
  description: string
  contact: string
  type: string
  availability: string
}

const resources: Resource[] = [
  {
    id: 1,
    title: "National Suicide Prevention Lifeline",
    description: "Free and confidential support for people in distress, prevention and crisis resources.",
    contact: "Call or text 988",
    type: "Crisis Support",
    availability: "24/7"
  },
  {
    id: 2,
    title: "Crisis Text Line",
    description: "Free, 24/7 support for those in crisis. Text with a trained Crisis Counselor.",
    contact: "Text HELLO to 741741",
    type: "Crisis Support",
    availability: "24/7"
  },
  {
    id: 3,
    title: "SAMHSA National Helpline",
    description: "Treatment referral and information service for individuals and families facing mental health and/or substance use disorders.",
    contact: "1-800-662-4357",
    type: "Information & Referral",
    availability: "24/7"
  },
  {
    id: 4,
    title: "NAMI Helpline",
    description: "National Alliance on Mental Illness provides information, resource referrals and support.",
    contact: "1-800-950-6264",
    type: "Information & Support",
    availability: "Mon-Fri, 10am-10pm ET"
  },
  {
    id: 5,
    title: "Psychology Today - Find a Therapist",
    description: "Search for licensed therapists, psychiatrists, treatment centers, and support groups in your area.",
    contact: "Visit psychologytoday.com",
    type: "Professional Help",
    availability: "Online Directory"
  },
  {
    id: 6,
    title: "BetterHelp",
    description: "Online counseling platform connecting you with licensed therapists via video, phone, or messaging.",
    contact: "Visit betterhelp.com",
    type: "Online Therapy",
    availability: "Flexible scheduling"
  },
  {
    id: 7,
    title: "Talkspace",
    description: "Online therapy with licensed therapists through text, audio, and video messaging.",
    contact: "Visit talkspace.com",
    type: "Online Therapy",
    availability: "Flexible scheduling"
  },
  {
    id: 8,
    title: "Mental Health America",
    description: "Screening tools, information, and resources for mental health conditions.",
    contact: "Visit mhanational.org",
    type: "Information & Screening",
    availability: "Online Resources"
  }
]

const copingStrategies = [
  {
    title: "Deep Breathing",
    description: "Practice 4-7-8 breathing: Inhale for 4 counts, hold for 7, exhale for 8.",
    icon: "🫁"
  },
  {
    title: "Physical Activity",
    description: "Even a 10-minute walk can boost mood and reduce stress.",
    icon: "🏃"
  },
  {
    title: "Journaling",
    description: "Write down your thoughts and feelings to process emotions.",
    icon: "📝"
  },
  {
    title: "Social Connection",
    description: "Reach out to friends, family, or support groups.",
    icon: "👥"
  },
  {
    title: "Mindfulness",
    description: "Practice being present in the moment without judgment.",
    icon: "🧘"
  },
  {
    title: "Healthy Sleep",
    description: "Maintain a consistent sleep schedule and bedtime routine.",
    icon: "😴"
  }
]

export default function Resources() {
  const [filter, setFilter] = useState<string>("All")

  const types = ["All", ...Array.from(new Set(resources.map(r => r.type)))]
  const filteredResources = filter === "All" ? resources : resources.filter(r => r.type === filter)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MindCare
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors duration-200">
                Home
              </Link>
              <Link href="/assessment" className="text-gray-700 hover:text-purple-600 transition-colors duration-200">
                Assessment
              </Link>
              <Link href="/awareness" className="text-gray-700 hover:text-purple-600 transition-colors duration-200">
                Awareness
              </Link>
              <Link href="/resources" className="text-purple-600 font-semibold">
                Resources
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Mental Health Resources
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find professional help, crisis support, and coping strategies
            </p>
          </div>

          {/* Emergency Banner */}
          <div className="bg-red-500 text-white rounded-2xl p-6 mb-12 shadow-xl">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">In Crisis? Get Help Now</h2>
                <p className="text-red-100">If you're thinking about suicide or need immediate support</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href="tel:988" 
                  className="px-6 py-3 bg-white text-red-600 rounded-full font-bold hover:bg-red-50 transition-colors text-center"
                >
                  Call 988
                </a>
                <a 
                  href="sms:741741?body=HELLO" 
                  className="px-6 py-3 bg-white/20 text-white rounded-full font-bold hover:bg-white/30 transition-colors text-center"
                >
                  Text 741741
                </a>
              </div>
            </div>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  filter === type
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {filteredResources.map((resource, index) => (
              <div
                key={resource.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 p-6"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {resource.title}
                    </h3>
                    <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
                      {resource.type}
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {resource.description}
                </p>
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex items-center text-gray-700">
                    <span className="font-semibold mr-2">Contact:</span>
                    <span className="text-purple-600 font-medium">{resource.contact}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <span className="font-semibold mr-2">Available:</span>
                    <span>{resource.availability}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coping Strategies */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Coping Strategies
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {copingStrategies.map((strategy, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{strategy.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {strategy.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {strategy.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Self-Care Tips */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <h2 className="text-3xl font-bold mb-6">Daily Self-Care Tips</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <p>Start your day with a positive affirmation</p>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <p>Take regular breaks throughout the day</p>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <p>Stay hydrated and eat nutritious meals</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <p>Limit social media and news consumption</p>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <p>Practice gratitude - list 3 things you're thankful for</p>
                </div>
                <div className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <p>Connect with loved ones regularly</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Check Your Mental Health?
            </h3>
            <Link 
              href="/assessment"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Take the Assessment
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            These resources are provided for informational purposes. Always consult with qualified healthcare professionals.
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 MindCare. Your mental health matters.
          </p>
        </div>
      </footer>
    </div>
  )
}
