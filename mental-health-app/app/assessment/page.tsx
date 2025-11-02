"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Question {
  id: number
  text: string
  category: 'depression' | 'stress'
}

const questions: Question[] = [
  // Depression questions (PHQ-9 inspired)
  { id: 1, text: "Little interest or pleasure in doing things", category: "depression" },
  { id: 2, text: "Feeling down, depressed, or hopeless", category: "depression" },
  { id: 3, text: "Trouble falling or staying asleep, or sleeping too much", category: "depression" },
  { id: 4, text: "Feeling tired or having little energy", category: "depression" },
  { id: 5, text: "Poor appetite or overeating", category: "depression" },
  { id: 6, text: "Feeling bad about yourself or that you are a failure", category: "depression" },
  { id: 7, text: "Trouble concentrating on things", category: "depression" },
  { id: 8, text: "Moving or speaking slowly, or being fidgety or restless", category: "depression" },
  { id: 9, text: "Thoughts that you would be better off dead", category: "depression" },
  
  // Stress questions (PSS inspired)
  { id: 10, text: "Been upset because of something that happened unexpectedly", category: "stress" },
  { id: 11, text: "Felt unable to control important things in your life", category: "stress" },
  { id: 12, text: "Felt nervous and stressed", category: "stress" },
  { id: 13, text: "Felt difficulties were piling up so high you could not overcome them", category: "stress" },
  { id: 14, text: "Been angered because of things outside of your control", category: "stress" },
]

const options = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "Several days" },
  { value: 2, label: "More than half the days" },
  { value: 3, label: "Nearly every day" },
]

export default function Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ [key: number]: number }>({})
  const [isAnimating, setIsAnimating] = useState(false)
  const router = useRouter()

  const handleAnswer = (value: number) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value })
    
    setIsAnimating(true)
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setIsAnimating(false)
      } else {
        // Calculate scores and navigate to results
        const depressionScore = questions
          .filter(q => q.category === 'depression')
          .reduce((sum, q) => sum + (answers[q.id] || 0), 0)
        
        const stressScore = questions
          .filter(q => q.category === 'stress')
          .reduce((sum, q) => sum + (answers[q.id] || 0), 0)
        
        localStorage.setItem('assessmentResults', JSON.stringify({
          depressionScore,
          stressScore,
          totalQuestions: questions.length,
          timestamp: new Date().toISOString()
        }))
        
        router.push('/results')
      }
    }, 300)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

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
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-purple-600">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className={`bg-white rounded-3xl shadow-2xl p-8 md:p-12 transform transition-all duration-300 ${isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
            <div className="mb-8">
              <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-6">
                {questions[currentQuestion].category === 'depression' ? 'Depression Assessment' : 'Stress Assessment'}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-relaxed">
                Over the last 2 weeks, how often have you been bothered by:
              </h2>
              <p className="text-xl md:text-2xl text-gray-700 mt-6 leading-relaxed">
                {questions[currentQuestion].text}
              </p>
            </div>

            {/* Answer Options */}
            <div className="space-y-4">
              {options.map((option, index) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full p-6 text-left bg-gradient-to-r from-gray-50 to-gray-100 hover:from-purple-50 hover:to-blue-50 rounded-2xl border-2 border-gray-200 hover:border-purple-400 transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-gray-800 group-hover:text-purple-700 transition-colors">
                      {option.label}
                    </span>
                    <div className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-purple-500 group-hover:bg-purple-500 transition-all duration-300"></div>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-between items-center">
              {currentQuestion > 0 && (
                <button
                  onClick={() => {
                    setIsAnimating(true)
                    setTimeout(() => {
                      setCurrentQuestion(currentQuestion - 1)
                      setIsAnimating(false)
                    }, 300)
                  }}
                  className="px-6 py-3 text-purple-600 hover:text-purple-700 font-semibold transition-colors"
                >
                  ← Previous
                </button>
              )}
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-2xl">
            <p className="text-sm text-gray-700">
              <strong className="text-blue-700">Privacy Notice:</strong> Your responses are completely confidential and stored only on your device. We do not collect or share any personal information.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
