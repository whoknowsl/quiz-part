import { ArrowLeft, Globe } from "lucide-react";
import { Button } from "./ui/button";

interface QuizHeaderProps {
  title: string;
  subtitle: string;
  dueDate?: string;
  onBack?: () => void;
}

export function QuizHeader({ title, subtitle, dueDate, onBack }: QuizHeaderProps) {
  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-8 py-4">
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-4">
            {onBack && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 -ml-2"
              >
                <ArrowLeft className="size-4 mr-2" />
                Back
              </Button>
            )}
            <div>
              <h1 className="text-xl text-gray-900">{title}</h1>
              <p className="text-sm text-gray-600">{subtitle}</p>
            </div>
          </div>
          {dueDate && (
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Globe className="size-4" />
              <span>
                <span className="font-medium">Due</span> {dueDate}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
