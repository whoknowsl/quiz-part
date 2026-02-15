import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { XCircle, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

interface QuizRetryProps {
  score: number;
  total: number;
  onRetry: () => void;
}

export function QuizRetry({ score, total, onRetry }: QuizRetryProps) {
  const [countdown, setCountdown] = useState(3);
  const percentage = Math.round((score / total) * 100);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      onRetry();
    }
  }, [countdown, onRetry]);

  return (
    <Card className="p-8 max-w-2xl mx-auto text-center">
      <div className="mb-6">
        <XCircle className="size-20 mx-auto mb-4 text-red-500" />
        <h2 className="text-3xl mb-2">Score Below Passing Grade</h2>
        <p className="text-gray-600">
          You need at least 80% to pass this quiz.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <div className="text-6xl mb-2 text-red-600">{percentage}%</div>
        <div className="text-xl text-gray-600 mb-4">
          {score} out of {total} correct
        </div>
        <div className="inline-block px-4 py-2 rounded-full bg-red-100 text-red-800">
          Below Passing Grade (80% required)
        </div>
      </div>

      <div className="mb-6">
        <p className="text-lg mb-2">Restarting quiz in...</p>
        <div className="text-5xl text-blue-600 font-bold">{countdown}</div>
      </div>

      <Button onClick={onRetry} size="lg">
        <RefreshCw className="size-4 mr-2" />
        Retry Now
      </Button>
    </Card>
  );
}
