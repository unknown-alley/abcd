"use client"

import { useState } from 'react'
import Link from 'next/link'

interface Post {
  id: number
  title: string
  excerpt: string
  content: string
  category: string
  readTime: string
  color: string
}

const posts: Post[] = [
  {
    id: 1,
    title: "Understanding Depression: More Than Just Sadness",
    excerpt: "Depression is a complex mental health condition that affects millions worldwide. Learn about its symptoms, causes, and treatment options.",
    content: "Depression is more than feeling sad or going through a rough patch. It's a serious mental health condition that requires understanding and medical care. Common symptoms include persistent sadness, loss of interest in activities, changes in appetite, sleep disturbances, and difficulty concentrating. If you're experiencing these symptoms for more than two weeks, it's important to seek professional help.",
    category: "Depression",
    readTime: "5 min read",
    color: "blue"
  },
  {
    id: 2,
    title: "Managing Stress in Daily Life",
    excerpt: "Discover practical techniques to manage stress and improve your overall well-being in today's fast-paced world.",
    content: "Stress is a natural response to challenging situations, but chronic stress can harm your health. Effective stress management techniques include regular exercise, mindfulness meditation, deep breathing exercises, maintaining a healthy sleep schedule, and setting boundaries. Remember, it's okay to say no and prioritize your mental health.",
    category: "Stress Management",
    readTime: "4 min read",
    color: "purple"
  },
  {
    id: 3,
    title: "The Importance of Sleep for Mental Health",
    excerpt: "Quality sleep is crucial for mental well-being. Learn how sleep affects your mood and cognitive function.",
    content: "Sleep and mental health are closely connected. Poor sleep can contribute to mental health problems, and mental health problems can make it harder to sleep. Aim for 7-9 hours of quality sleep each night. Create a bedtime routine, avoid screens before bed, keep your bedroom cool and dark, and maintain a consistent sleep schedule.",
    category: "Wellness",
    readTime: "6 min read",
    color: "green"
  },
  {
    id: 4,
    title: "Breaking the Stigma Around Mental Health",
    excerpt: "Mental health stigma prevents many from seeking help. Let's work together to create a more understanding society.",
    content: "Stigma surrounding mental health can lead to discrimination and prevent people from seeking help. We can break this stigma by educating ourselves, speaking openly about mental health, showing compassion, and challenging stereotypes. Remember, mental health conditions are medical conditions, not character flaws.",
    category: "Awareness",
    readTime: "5 min read",
    color: "pink"
  },
  {
    id: 5,
    title: "Mindfulness and Meditation for Beginners",
    excerpt: "Start your mindfulness journey with these simple techniques that can help reduce anxiety and improve focus.",
    content: "Mindfulness is the practice of being present in the moment without judgment. Start with just 5 minutes a day: find a quiet space, focus on your breath, and gently bring your attention back when your mind wanders. Apps and guided meditations can help beginners. Regular practice can reduce anxiety, improve focus, and enhance emotional regulation.",
    category: "Techniques",
    readTime: "7 min read",
    color: "indigo"
  },
  {
    id: 6,
    title: "When to Seek Professional Help",
    excerpt: "Knowing when to reach out for professional support is an important step in your mental health journey.",
    content: "Seek professional help if you're experiencing persistent symptoms that interfere with daily life, thoughts of self-harm, substance abuse, or if self-help strategies aren't working. Mental health professionals include therapists, counselors, psychologists, and psychiatrists. There's no shame in seeking help – it's a sign of strength and self-awareness.",
    category: "Resources",
    readTime: "5 min read",
    color: "orange"
  }
]

export default function Awareness() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [filter, setFilter] = useState<string>("All")

  const categories = ["All", ...Array.from(new Set(posts.map(p => p.category)))]
  const filteredPosts = filter === "All" ? posts : posts.filter(p => p.category === filter)

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; hover: string } } = {
      blue: { bg: "bg-blue-100", text: "text-blue-700", hover: "hover:bg-blue-200" },
      purple: { bg: "bg-purple-100", text: "text-purple-700", hover: "hover:bg-purple-200" },
      green: { bg: "bg-green-100", text: "text-green-700", hover: "hover:bg-green-200" },
      pink: { bg: "bg-pink-100", text: "text-pink-700", hover: "hover:bg-pink-200" },
      indigo: { bg: "bg-indigo-100", text: "text-indigo-700", hover: "hover:bg-indigo-200" },
      orange: { bg: "bg-orange-100", text: "text-orange-700", hover: "hover:bg-orange-200" }
    }
    return colors[color] || colors.blue
  }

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
              <Link href="/awareness" className="text-purple-600 font-semibold">
                Awareness
              </Link>
              <Link href="/resources" className="text-gray-700 hover:text-purple-600 transition-colors duration-200">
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
              Mental Health Awareness
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore articles, tips, and resources to better understand mental health and well-being
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  filter === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
                onClick={() => setSelectedPost(post)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`h-2 ${getColorClasses(post.color).bg.replace('100', '500')}`}></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getColorClasses(post.color).bg} ${getColorClasses(post.color).text}`}>
                      {post.category}
                    </span>
                    <span className="text-sm text-gray-500">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center text-purple-600 font-semibold group">
                    <span>Read more</span>
                    <span className="ml-2 transform group-hover:translate-x-2 transition-transform duration-300">→</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Featured Resources */}
          <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <h2 className="text-3xl font-bold mb-6">Need Immediate Support?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-3">Crisis Hotlines</h3>
                <ul className="space-y-2">
                  <li>National Suicide Prevention: 988</li>
                  <li>Crisis Text Line: Text HELLO to 741741</li>
                  <li>SAMHSA Helpline: 1-800-662-4357</li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-3">Online Resources</h3>
                <ul className="space-y-2">
                  <li>NAMI - National Alliance on Mental Illness</li>
                  <li>Mental Health America</li>
                  <li>Psychology Today - Find a Therapist</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Full Post */}
      {selectedPost && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-2 ${getColorClasses(selectedPost.color).bg.replace('100', '500')}`}></div>
            <div className="p-8 md:p-12">
              <div className="flex items-center justify-between mb-6">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getColorClasses(selectedPost.color).bg} ${getColorClasses(selectedPost.color).text}`}>
                  {selectedPost.category}
                </span>
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {selectedPost.title}
              </h2>
              <p className="text-gray-500 mb-6">{selectedPost.readTime}</p>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {selectedPost.content}
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-600 italic">
                  Remember: This information is for educational purposes only. Always consult with a qualified healthcare professional for personalized advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
