"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, RotateCcw } from "lucide-react"

const questions = [
  {
    question: "¿Cuál es la diferencia principal entre transmisión y comunicación en redes?",
    options: [
      "No hay diferencia, son sinónimos",
      "La transmisión solo envía datos, la comunicación asegura que sean recibidos y comprendidos",
      "La comunicación es más rápida que la transmisión",
      "La transmisión usa cables, la comunicación usa WiFi",
    ],
    correct: 1,
    explanation:
      "La transmisión es solo el envío de datos, mientras que la comunicación implica que el mensaje fue recibido, comprendido y confirmado.",
  },
  {
    question: "¿Qué protocolo es considerado el pilar de Internet?",
    options: ["HTTP", "FTP", "TCP/IP", "SMTP"],
    correct: 2,
    explanation:
      "TCP/IP es el conjunto de protocolos fundamental que permite el funcionamiento de Internet, dividiendo datos en paquetes y asignando direcciones.",
  },
  {
    question: "¿En qué año se considera que nació oficialmente Internet?",
    options: [
      "1969 con ARPANET",
      "1983 cuando ARPANET adoptó TCP/IP",
      "1991 con la World Wide Web",
      "1994 con el primer navegador comercial",
    ],
    correct: 1,
    explanation:
      "Aunque ARPANET comenzó en 1969, Internet como lo conocemos nació en 1983 cuando adoptó oficialmente el protocolo TCP/IP.",
  },
  {
    question: "¿Qué tipo de red cubre el área de una ciudad o campus universitario?",
    options: [
      "PAN (Personal Area Network)",
      "LAN (Local Area Network)",
      "MAN (Metropolitan Area Network)",
      "WAN (Wide Area Network)",
    ],
    correct: 2,
    explanation:
      "MAN (Metropolitan Area Network) es el tipo de red que cubre áreas metropolitanas como ciudades o campus universitarios grandes.",
  },
  {
    question: "¿Cuál es la característica principal de la Web 2.0?",
    options: [
      "Páginas estáticas solo de lectura",
      "Uso de inteligencia artificial",
      "Interactividad y contenido generado por usuarios",
      "Descentralización con blockchain",
    ],
    correct: 2,
    explanation:
      "La Web 2.0 se caracteriza por la interactividad y la capacidad de los usuarios de crear y compartir contenido, como en redes sociales y blogs.",
  },
]

export function QuizComponent() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const handleAnswerSelect = (answerIndex: number) => {
    if (quizCompleted) return

    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setQuizCompleted(true)
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswers([])
    setShowResults(false)
    setQuizCompleted(false)
  }

  const calculateScore = () => {
    return selectedAnswers.reduce((score, answer, index) => {
      return score + (answer === questions[index].correct ? 1 : 0)
    }, 0)
  }

  const getScoreColor = (score: number) => {
    if (score >= 4) return "text-green-600"
    if (score >= 3) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreMessage = (score: number) => {
    if (score === 5) return "¡Excelente! Dominas completamente el tema de redes 🎉"
    if (score >= 4) return "¡Muy bien! Tienes un buen conocimiento sobre redes 👏"
    if (score >= 3) return "Bien, pero puedes mejorar repasando algunos conceptos 📚"
    return "Te recomendamos repasar el contenido y volver a intentarlo 💪"
  }

  if (showResults) {
    const score = calculateScore()
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="border-2 border-cyan-200 shadow-lg">
          <CardHeader className="text-center bg-gradient-to-r from-cyan-50 to-green-50">
            <CardTitle className="text-2xl font-bold text-gray-800">Resultados del Cuestionario</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <div className={`text-4xl font-bold mb-2 ${getScoreColor(score)}`}>{score}/5</div>
              <p className="text-lg text-gray-600 mb-4">{getScoreMessage(score)}</p>
            </div>

            <div className="space-y-4">
              {questions.map((question, index) => {
                const userAnswer = selectedAnswers[index]
                const isCorrect = userAnswer === question.correct

                return (
                  <div key={index} className="border rounded-lg p-4 bg-gray-50">
                    <div className="flex items-start gap-3 mb-2">
                      {isCorrect ? (
                        <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={20} />
                      ) : (
                        <XCircle className="text-red-600 mt-1 flex-shrink-0" size={20} />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 mb-2">
                          {index + 1}. {question.question}
                        </p>
                        <p className="text-sm text-gray-600 mb-1">
                          <span className="font-medium">Tu respuesta:</span> {question.options[userAnswer]}
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-green-700 mb-1">
                            <span className="font-medium">Respuesta correcta:</span>{" "}
                            {question.options[question.correct]}
                          </p>
                        )}
                        <p className="text-sm text-gray-600 italic">{question.explanation}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="text-center mt-6">
              <Button
                onClick={handleRestart}
                className="bg-gradient-to-r from-cyan-600 to-green-600 hover:from-cyan-700 hover:to-green-700 text-white px-6 py-2"
              >
                <RotateCcw className="mr-2" size={16} />
                Intentar de nuevo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card className="border-2 border-cyan-200 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-cyan-50 to-green-50">
          <div className="flex justify-between items-center mb-2">
            <CardTitle className="text-xl font-bold text-gray-800">Cuestionario de Autoevaluación</CardTitle>
            <span className="text-sm text-gray-600">
              Pregunta {currentQuestion + 1} de {questions.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-cyan-600 to-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">{question.question}</h3>

          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedAnswers[currentQuestion] === index
                    ? "border-cyan-500 bg-cyan-50 text-cyan-800"
                    : "border-gray-200 hover:border-cyan-300 hover:bg-gray-50"
                }`}
              >
                <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            ))}
          </div>

          <div className="flex justify-between">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="outline"
              className="border-gray-300 bg-transparent"
            >
              Anterior
            </Button>

            <Button
              onClick={handleNext}
              disabled={selectedAnswers[currentQuestion] === undefined}
              className="bg-gradient-to-r from-cyan-600 to-green-600 hover:from-cyan-700 hover:to-green-700 text-white"
            >
              {currentQuestion === questions.length - 1 ? "Finalizar" : "Siguiente"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
