import { useState } from "react";
import { QuizQuestion } from "./components/quiz-question";
import { QuizHeader } from "./components/quiz-header";
import { QuizResults } from "./components/quiz-results";
import { QuizRetry } from "./components/quiz-retry";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./components/ui/dialog";
import { BookOpen, LayoutDashboard, Calendar, FileText, Search, Moon, Bell, ChevronDown, ChevronRight } from "lucide-react";
import { quizData } from "./data/quiz-data";
//import profileImage from "figma:asset/2d2712b8ea6ae911af8c59e2264e13655b3c6cb6.png";
export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<
    Record<number, string | string[]>
  >({});
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showRetry, setShowRetry] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const currentQuestion = quizData[currentQuestionIndex];
  const totalQuestions = quizData.length;
  const answeredCount = Object.keys(userAnswers).length;

  const handleAnswerChange = (answer: string | string[]) => {
    setUserAnswers({
      ...userAnswers,
      [currentQuestion.id]: answer,
    });
  };

  const handleSubmit = () => {
    const score = calculateScore();
    const percentage = Math.round((score / totalQuestions) * 100);
    const passed = percentage >= 80;
    
    setShowResults(true);
    setShowConfirmDialog(false);
  };

  const handleSubmitClick = () => {
    setShowConfirmDialog(true);
  };

  const calculateScore = () => {
    return quizData.reduce((score, question) => {
      const userAnswer = userAnswers[question.id];
      if (!userAnswer) return score;

      if (Array.isArray(userAnswer) && Array.isArray(question.correctAnswer)) {
        const isCorrect =
          userAnswer.length === question.correctAnswer.length &&
          userAnswer.every((ans) => question.correctAnswer.includes(ans));
        return isCorrect ? score + 1 : score;
      }

      return userAnswer === question.correctAnswer ? score + 1 : score;
    }, 0);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
    setShowRetry(false);
    setQuizStarted(false);
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
    setShowRetry(false);
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center">
                <div className="w-6 h-6 bg-orange-500 rounded-sm"></div>
              </div>
              <div>
                <div className="font-bold text-orange-600">Orange</div>
                <div className="font-bold text-gray-900">Digital Center</div>
              </div>
            </div>
          </div>

          <div className="flex-1 p-4">
            <div className="text-xs text-gray-500 mb-2 px-2">MENU</div>
            <nav className="space-y-1">
              <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <LayoutDashboard className="size-4" />
                <span>Dashboard</span>
                <ChevronDown className="size-4 ml-auto" />
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <Calendar className="size-4" />
                <span>Calendar</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg">
                <FileText className="size-4" />
                <span>FllRouge</span>
                <ChevronDown className="size-4 ml-auto" />
              </button>
            </nav>

            <div className="text-xs text-gray-500 mb-2 px-2 mt-6">OTHERS</div>
            <nav className="space-y-1">
              <button 
                onClick={handleStartQuiz}
                className="w-full flex items-center gap-3 px-3 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
              >
                <BookOpen className="size-4" />
                <span>Start Quiz</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1 max-w-xl">
              <button className="text-gray-400">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search or type command..."
                  className="w-full pl-10 pr-12 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 bg-white px-1.5 py-0.5 rounded border border-gray-200">
                  ⌘K
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="text-gray-500 hover:text-gray-700">
                <Moon className="size-5" />
              </button>
              <button className="text-gray-500 hover:text-gray-700 relative">
                <Bell className="size-5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 hover:bg-gray-50 rounded-lg px-2 py-1" onClick={handleStartQuiz}>
                <img src={profileImage} alt="Profile" className="size-8 rounded-full" />
                <span className="text-sm">Manal Bootcamper</span>
                <ChevronDown className="size-4 text-gray-400" />
              </button>
            </div>
          </header>

          {/* Profile Content */}
          <main className="flex-1 p-8">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-2xl text-gray-900">Profile</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Home</span>
                <ChevronRight className="size-4" />
                <span className="text-gray-900">Profile</span>
              </div>
            </div>

            <Card className="max-w-2xl mx-auto p-12 text-center">
              <img src={profileImage} alt="Profile" className="size-32 rounded-full mx-auto mb-6" />
              <h2 className="text-2xl text-gray-900 mb-2">Manal Bootcamper</h2>
              <p className="text-gray-600 mb-2">Full Stack developer</p>
              <p className="text-sm text-gray-500 mb-6">BOOTCAMPER · manoula9987@gmail.com</p>
            </Card>
          </main>
        </div>
      </div>
    );
  }

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / totalQuestions) * 100);
    const passed = percentage >= 80;

    return (
      <div className="min-h-screen bg-gray-50">
        <QuizHeader
          title="Module Quiz - Results"
          subtitle="Graded Assignment • 15 min"
          dueDate="Feb 14, 11:59 PM +01"
          onBack={handleRestart}
        />

        {/* Results Banner */}
        <div className={`py-6 ${passed ? 'bg-green-50 border-b-2 border-green-500' : 'bg-red-50 border-b-2 border-red-500'}`}>
          <div className="max-w-4xl mx-auto px-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className={`text-2xl mb-1 ${passed ? 'text-green-800' : 'text-red-800'}`}>
                  {passed ? 'Congratulations! You Passed' : 'Quiz Failed'}
                </h2>
                <p className={`text-sm ${passed ? 'text-green-700' : 'text-red-700'}`}>
                  Your score: {score} out of {totalQuestions} ({percentage}%)
                </p>
                {!passed && (
                  <p className="text-sm text-red-700 mt-1">
                    You need at least 80% to pass. Please review the correct answers below and try again.
                  </p>
                )}
              </div>
              <div className="text-right">
                <div className={`text-5xl mb-1 ${passed ? 'text-green-600' : 'text-red-600'}`}>
                  {percentage}%
                </div>
                <div className="text-sm text-gray-600">
                  {passed ? 'Passing Grade' : 'Minimum: 80%'}
                </div>
                {!passed && (
                  <button
                    onClick={handleRetry}
                    className="mt-4 w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center text-2xl transition-colors"
                    title="Retry Quiz"
                  >
                    ↻
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-8 py-8">
          <h3 className="text-lg mb-6 text-gray-700">Review Your Answers</h3>
          
          {quizData.map((question, index) => (
            <QuizQuestion
              key={question.id}
              question={question}
              questionNumber={index + 1}
              totalQuestions={totalQuestions}
              userAnswer={userAnswers[question.id] || null}
              onAnswerChange={() => {}} // Disabled in results view
              showFeedback={true}
            />
          ))}
        </div>
      </div>
    );
  }

  if (showRetry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
        <QuizRetry
          score={calculateScore()}
          total={totalQuestions}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-8 py-8">
        <QuizHeader
          title="Module Quiz"
          subtitle="Graded Assignment • 15 min"
          dueDate="Feb 14, 11:59 PM +01"
        />

        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl text-gray-900 mb-2">Practice Quiz</h2>
              <p className="text-sm text-gray-600">
                Answer all questions • {totalQuestions} questions •{" "}
                {quizData.reduce((acc, q) => acc + (q.points || 1), 0)} total
                points
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Progress</div>
              <div className="text-2xl text-blue-600">
                {answeredCount} / {totalQuestions}
              </div>
            </div>
          </div>

          {quizData.map((question, index) => (
            <QuizQuestion
              key={question.id}
              question={question}
              questionNumber={index + 1}
              totalQuestions={totalQuestions}
              userAnswer={userAnswers[question.id] || null}
              onAnswerChange={(answer) => {
                setUserAnswers({
                  ...userAnswers,
                  [question.id]: answer,
                });
              }}
              showFeedback={false}
            />
          ))}

          <div className="mt-12 flex justify-end">
            <Button
              onClick={handleSubmitClick}
              disabled={answeredCount < totalQuestions}
              size="lg"
              className="px-8"
            >
              Submit
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8"
            >
              Save draft
            </Button>
          </div>

          {answeredCount < totalQuestions && (
            <div className="mt-4 text-center text-sm text-gray-600">
              Please answer all questions before submitting (
              {totalQuestions - answeredCount} remaining)
            </div>
          )}
        </div>
      </div>

      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Ready to submit?</DialogTitle>
          </DialogHeader>
          <DialogFooter className="gap-3 sm:gap-3">
            <Button
              onClick={handleSubmit}
              size="lg"
              className="px-8"
            >
              Submit
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              size="lg"
              className="px-8"
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}