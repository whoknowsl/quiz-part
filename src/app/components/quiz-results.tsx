import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Trophy, RefreshCw } from "lucide-react";

interface QuizResultsProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export function QuizResults({
  score,
  total,
  onRestart,
}: QuizResultsProps) {
  const percentage = Math.round((score / total) * 100);

  return (
    <Card className="p-8 max-w-2xl mx-auto text-center">
      <div className="mb-6">
        <Trophy className="size-20 mx-auto mb-4 text-yellow-500" />
        <h2 className="text-3xl mb-2">Congratulations! 🎉</h2>
        <p className="text-gray-600">
          You've passed the quiz with flying colors!
        </p>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 mb-8 border-2 border-green-200">
        <div className="text-6xl mb-2 text-green-600">{percentage}%</div>
        <div className="text-xl text-gray-700 mb-4">
          {score} out of {total} correct
        </div>
        <div className="inline-block px-4 py-2 rounded-full bg-green-500 text-white">
          ✓ Passed
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-600">
          Great job! You've demonstrated a strong understanding of React fundamentals.
        </p>
      </div>

      <Button onClick={onRestart} size="lg">
        <RefreshCw className="size-4 mr-2" />
        Take Quiz Again
      </Button>
    </Card>
  );
}