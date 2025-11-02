"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Results {
  depressionScore: number
  stressScore: number
  totalQuestions: number
  timestamp: string
}

interface ScoreInterpretation {
  level: string
  color: string
  message: string
  recommendations: string[]
}

export default function Results() {
  const [results, setResults] = useState<Results | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const storedResults = localStorage.getItem('assessmentResults')
    if (storedResults) {
      setResults(JSON.parse(storedResults))
      setTimeout(() => setIsVisible(true), 100)
    } else {
      router.push('/assessment')
    }
  }, [router])

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your results...</p>
        </div>
      </div>
    )
  }

  const getDepressionInterpretation = (score: number): ScoreInterpretation => {
    if (score <= 4) {
      return {
        level: "Minimal",
        color: "green",
        message: "Your responses suggest minimal depression symptoms.",
        recommendations: [
          "Continue maintaining healthy habits like regular exercise and good sleep",
          "Stay connected with friends and family",
          "Practice stress management techniques",
          "Monitor your mental health regularly"
        ]
      }
    } else if (score <= 9) {
      return {
        level: "Mild",
        color: "yellow",
        message: "Your responses suggest mild depression symptoms.",
        recommendations: [
          "Consider talking to a mental health professional",
          "Engage in regular physical activity",
          "Practice mindfulness or meditation",
          "Maintain a consistent sleep schedule",
          "Connect with supportive friends or family"
        ]
      }
    } else if (score <= 14) {
      return {
        level: "Moderate",
        color: "orange",
        message: "Your responses suggest moderate depression symptoms.",
        recommendations: [
          "We strongly recommend consulting with a mental health professional",
          "Consider therapy or counseling",
          "Establish a daily routine",
          "Avoid isolation - reach out to trusted individuals",
          "Limit alcohol and avoid recreational drugs"
        ]
      }
    } else {
      return {
        level: "Severe",
        color: "red",
        message: "Your responses suggest severe depression symptoms.",
        recommendations: [
          "Please seek professional help immediately",
          "Contact a mental health crisis line if needed (988)",
          "Schedule an appointment with a psychiatrist or therapist",
          "Inform trusted family members or friends",
          "Do not make major life decisions right now"
        ]
      }
    }
  }

  const getStressInterpretation = (score: number): ScoreInterpretation => {
    if (score <= 5) {
      return {
        level: "Low",
        color: "green",
        message: "Your stress levels appear to be well-managed.",
        recommendations: [
          "Continue your current stress management practices",
          "Maintain work-life balance",
          "Keep up with healthy lifestyle habits"
        ]
      }
    } else if (score <= 10) {
      return {
        level: "Moderate",
        color: "yellow",
        message: "You're experiencing moderate stress levels.",
        recommendations: [
          "Practice relaxation techniques like deep breathing",
          "Set boundaries in work and personal life",
          "Make time for activities you enjoy",
          "Consider talking to someone about your stressors"
        ]
      }
    } else {
      return {
        level: "High",
        color: "orange",
        message: "You're experiencing high stress levels.",
        recommendations: [
          "Consider professional stress management counseling",
          "Identify and address major stressors in your life",
          "Practice daily relaxation exercises",
          "Ensure adequate sleep and nutrition",
          "Seek support from friends, family, or professionals"
        ]
      }
    }
  }

  const depressionInterp = getDepressionInterpretation(results.depressionScore)
  const stressInterp = getStressInterpretation(results.stressScore)

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; border: string } } = {
      green: { bg: "bg-green-100", text: "text-green-800", border: "border-green-500" },
      yellow: { bg: "bg-yellow-100", text: "text-yellow-800", border: "border-yellow-500" },
      orange: { bg: "bg-orange-100", text: "text-orange-800", border: "border-orange-500" },
      red: { bg: "bg-red-100", text: "text-red-800", border: "border-red-500" }
    }
    return colors[color] || colors.green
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
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Your Assessment Results
            </h1>
            <p className="text-xl text-gray-600">
              Here's what your responses indicate
            </p>
          </div>

          {/* Depression Results */}
          <div className={`bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8 transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Depression Assessment</h2>
              <div className={`px-6 py-3 rounded-full ${getColorClasses(depressionInterp.color).bg} ${getColorClasses(depressionInterp.color).text} font-bold text-lg`}>
                {depressionInterp.level}
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Score</span>
                <span className="font-bold text-gray-900">{results.depressionScore} / 27</span>
              </div>
              <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${depressionInterp.color === 'green' ? 'from-green-400 to-green-600' : depressionInterp.color === 'yellow' ? 'from-yellow-400 to-yellow-600' : depressionInterp.color === 'orange' ? 'from-orange-400 to-orange-600' : 'from-red-400 to-red-600'} transition-all duration-1000`}
                  style={{ width: `${(results.depressionScore / 27) * 100}%` }}
                ></div>
              </div>
            </div>

            <p className="text-lg text-gray-700 mb-6">{depressionInterp.message}</p>

            <div className={`border-l-4 ${getColorClasses(depressionInterp.color).border} ${getColorClasses(depressionInterp.color).bg} p-6 rounded-r-2xl`}>
              <h3 className="font-bold text-gray-900 mb-3">Recommendations:</h3>
              <ul className="space-y-2">
                {depressionInterp.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stress Results */}
          <div className={`bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-8 transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Stress Assessment</h2>
              <div className={`px-6 py-3 rounded-full ${getColorClasses(stressInterp.color).bg} ${getColorClasses(stressInterp.color).text} font-bold text-lg`}>
                {stressInterp.level}
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Score</span>
                <span className="font-bold text-gray-900">{results.stressScore} / 15</span>
              </div>
              <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${stressInterp.color === 'green' ? 'from-green-400 to-green-600' : stressInterp.color === 'yellow' ? 'from-yellow-400 to-yellow-600' : 'from-orange-400 to-orange-600'} transition-all duration-1000`}
                  style={{ width: `${(results.stressScore / 15) * 100}%` }}
                ></div>
              </div>
            </div>

            <p className="text-lg text-gray-700 mb-6">{stressInterp.message}</p>

            <div className={`border-l-4 ${getColorClasses(stressInterp.color).border} ${getColorClasses(stressInterp.color).bg} p-6 rounded-r-2xl`}>
              <h3 className="font-bold text-gray-900 mb-3">Recommendations:</h3>
              <ul className="space-y-2">
                {stressInterp.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Crisis Resources */}
          <div className={`bg-red-50 border-2 border-red-300 rounded-3xl p-8 mb-8 transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h3 className="text-xl font-bold text-red-900 mb-4">Crisis Resources</h3>
            <div className="space-y-3 text-gray-800">
              <p><strong>National Suicide Prevention Lifeline:</strong> 988 (24/7)</p>
              <p><strong>Crisis Text Line:</strong> Text "HELLO" to 741741</p>
              <p><strong>SAMHSA National Helpline:</strong> 1-800-662-4357</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <Link 
              href="/awareness"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 text-center"
            >
              Learn More About Mental Health
            </Link>
            <Link 
              href="/resources"
              className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-purple-200 text-center"
            >
              Find Professional Help
            </Link>
          </div>

          {/* Disclaimer */}
          <div className="mt-12 text-center text-sm text-gray-600">
            <p>
              This assessment is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. 
              Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
