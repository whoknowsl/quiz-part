import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { CheckCircle2, XCircle } from "lucide-react";

export interface Question {
  id: number;
  question: string;
  type: "single" | "multiple" | "boolean";
  options: string[];
  correctAnswer: string | string[];
  explanation?: string;
  points?: number;
}

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  userAnswer: string | string[] | null;
  onAnswerChange: (answer: string | string[]) => void;
  showFeedback: boolean;
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  userAnswer,
  onAnswerChange,
  showFeedback,
}: QuizQuestionProps) {
  const isCorrect = () => {
    if (!userAnswer) return false;
    if (Array.isArray(userAnswer) && Array.isArray(question.correctAnswer)) {
      return (
        userAnswer.length === question.correctAnswer.length &&
        userAnswer.every((ans) => question.correctAnswer.includes(ans))
      );
    }
    return userAnswer === question.correctAnswer;
  };

  const handleMultipleSelect = (option: string, checked: boolean) => {
    const currentAnswers = Array.isArray(userAnswer) ? userAnswer : [];
    if (checked) {
      onAnswerChange([...currentAnswers, option]);
    } else {
      onAnswerChange(currentAnswers.filter((ans) => ans !== option));
    }
  };

  return (
    <div className="mb-12">
      <div className="flex justify-between items-start mb-6">
        <div className="flex gap-3">
          <span className="text-gray-700">{questionNumber}.</span>
          <h2 className="text-gray-900 flex-1">{question.question}</h2>
        </div>
        <span className="text-sm text-blue-600 whitespace-nowrap ml-4">
          {question.points || 1} point{(question.points || 1) > 1 ? "s" : ""}
        </span>
      </div>

      {question.type === "single" || question.type === "boolean" ? (
        <RadioGroup
          value={userAnswer as string}
          onValueChange={onAnswerChange}
          disabled={showFeedback}
        >
          <div className="space-y-4 ml-8">
            {question.options.map((option, index) => {
              const isSelected = userAnswer === option;
              const isCorrectOption = question.correctAnswer === option;
              const showCorrect = showFeedback && isCorrectOption;
              const showIncorrect = showFeedback && isSelected && !isCorrect();

              return (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-colors ${
                    showCorrect
                      ? 'bg-green-50 border-green-500'
                      : showIncorrect
                      ? 'bg-red-50 border-red-500'
                      : 'border-transparent'
                  }`}
                >
                  <RadioGroupItem value={option} id={`option-${questionNumber}-${index}`} />
                  <Label
                    htmlFor={`option-${questionNumber}-${index}`}
                    className={`cursor-pointer flex-1 ${
                      showCorrect
                        ? 'text-green-800'
                        : showIncorrect
                        ? 'text-red-800'
                        : 'text-gray-700'
                    }`}
                  >
                    {option}
                  </Label>
                  {showCorrect && (
                    <CheckCircle2 className="size-5 text-green-600" />
                  )}
                  {showIncorrect && (
                    <XCircle className="size-5 text-red-600" />
                  )}
                </div>
              );
            })}
          </div>
        </RadioGroup>
      ) : (
        <div className="space-y-4 ml-8">
          {question.options.map((option, index) => {
            const isSelected = Array.isArray(userAnswer)
              ? userAnswer.includes(option)
              : false;
            const isCorrectOption = Array.isArray(question.correctAnswer)
              ? question.correctAnswer.includes(option)
              : false;
            const showCorrect = showFeedback && isCorrectOption;
            const showIncorrect = showFeedback && isSelected && !isCorrectOption;

            return (
              <div
                key={index}
                className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-colors ${
                  showCorrect
                    ? 'bg-green-50 border-green-500'
                    : showIncorrect
                    ? 'bg-red-50 border-red-500'
                    : 'border-transparent'
                }`}
              >
                <Checkbox
                  id={`option-${questionNumber}-${index}`}
                  checked={isSelected}
                  onCheckedChange={(checked) =>
                    handleMultipleSelect(option, checked as boolean)
                  }
                  disabled={showFeedback}
                />
                <Label
                  htmlFor={`option-${questionNumber}-${index}`}
                  className={`cursor-pointer flex-1 ${
                    showCorrect
                      ? 'text-green-800'
                      : showIncorrect
                      ? 'text-red-800'
                      : 'text-gray-700'
                  }`}
                >
                  {option}
                </Label>
                {showCorrect && (
                  <CheckCircle2 className="size-5 text-green-600" />
                )}
                {showIncorrect && <XCircle className="size-5 text-red-600" />}
              </div>
            );
          })}
        </div>
      )}

      {showFeedback && (
        <div
          className={`mt-6 ml-8 p-4 rounded-lg ${
            isCorrect() ? "bg-green-50" : "bg-red-50"
          }`}
        >
          <div className="flex items-start gap-3">
            {isCorrect() ? (
              <CheckCircle2 className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
            ) : (
              <XCircle className="size-5 text-red-600 mt-0.5 flex-shrink-0" />
            )}
            <div>
              <p className={isCorrect() ? "text-green-800" : "text-red-800"}>
                {isCorrect() ? "Correct!" : "Incorrect"}
              </p>
              {question.explanation && (
                <p className="text-sm mt-1 text-gray-700">
                  {question.explanation}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}