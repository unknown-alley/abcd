"use client"

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MindCare
              </h1>
            </div>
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
              <Link href="/resources" className="text-gray-700 hover:text-purple-600 transition-colors duration-200">
                Resources
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Mental Health
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Matters
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Take a moment to check in with yourself. Our confidential assessment helps you understand your mental well-being and provides personalized support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/assessment"
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                <span className="relative z-10">Start Assessment</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link 
                href="/awareness"
                className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-purple-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Confidential Assessment"
              description="Take our scientifically-backed questionnaire in a safe, private environment. Your responses are completely confidential."
              delay="0"
            />
            <FeatureCard 
              title="Instant Results"
              description="Receive immediate feedback and personalized recommendations based on your responses."
              delay="200"
            />
            <FeatureCard 
              title="Mental Health Resources"
              description="Access curated articles, coping strategies, and professional resources to support your journey."
              delay="400"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">You Are Not Alone</h3>
            <p className="text-xl text-gray-600">Mental health affects millions worldwide</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <StatCard number="1 in 5" label="Adults experience mental illness annually" />
            <StatCard number="50%" label="Of mental health conditions begin by age 14" />
            <StatCard number="75%" label="Of people don't receive adequate treatment" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Take the First Step?
            </h3>
            <p className="text-xl text-white/90 mb-8">
              Understanding your mental health is the first step toward wellness
            </p>
            <Link 
              href="/assessment"
              className="inline-block px-8 py-4 bg-white text-purple-600 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Begin Your Assessment
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            If you're in crisis, please call the National Suicide Prevention Lifeline: 988
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 MindCare. This tool is for informational purposes only and is not a substitute for professional medical advice.
          </p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ title, description, delay }: { title: string; description: string; delay: string }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), parseInt(delay))
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div 
      className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
    >
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-6 flex items-center justify-center transform rotate-3 hover:rotate-6 transition-transform duration-300">
        <div className="w-8 h-8 bg-white rounded-lg"></div>
      </div>
      <h4 className="text-2xl font-bold text-gray-900 mb-4">{title}</h4>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="transform hover:scale-110 transition-transform duration-300">
      <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
        {number}
      </div>
      <p className="text-gray-600 text-lg">{label}</p>
    </div>
  )
}
