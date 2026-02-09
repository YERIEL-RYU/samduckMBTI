import { useState } from 'react'
import Intro from './components/Intro'
import Question from './components/Question'
import Result from './components/Result'
import { QUESTIONS } from './data/questions'
import { calculateMbti } from './utils/calculateMbti'

function App() {
  const [started, setStarted] = useState(false)
  const [answers, setAnswers] = useState({})
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [completed, setCompleted] = useState(false)

  const handleStart = () => setStarted(true)

  const handleAnswer = (questionId, choice) => {
    const newAnswers = { ...answers, [questionId]: choice }
    setAnswers(newAnswers)

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      setCompleted(true)
    }
  }

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleRestart = () => {
    setAnswers({})
    setCurrentQuestion(0)
    setCompleted(false)
  }

  if (!started) {
    return <Intro onStart={handleStart} />
  }

  if (completed) {
    const mbtiType = calculateMbti(answers)
    return (
      <Result
        mbtiType={mbtiType}
        onRestart={handleRestart}
      />
    )
  }

  return (
    <Question
      question={QUESTIONS[currentQuestion]}
      answers={answers}
      totalQuestions={QUESTIONS.length}
      onAnswer={handleAnswer}
      onBack={handleBack}
      canGoBack={currentQuestion > 0}
    />
  )
}

export default App
