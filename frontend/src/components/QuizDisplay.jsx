import React, { useState } from 'react';
import { CheckCircle, XCircle, Lightbulb, BookOpen, Link as LinkIcon, Tag } from 'lucide-react';

export default function QuizDisplay({ quizData }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (questionIndex, answer) => {
    if (!showResults) {
      setSelectedAnswers({
        ...selectedAnswers,
        [questionIndex]: answer,
      });
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  const calculateScore = () => {
    let correct = 0;
    quizData.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct_answer) {
        correct++;
      }
    });
    return correct;
  };

  const score = showResults ? calculateScore() : 0;
  const totalQuestions = quizData.questions.length;
  const percentage = showResults ? Math.round((score / totalQuestions) * 100) : 0;

  return (
    <div className="space-y-6">
      
      <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
        <div className="flex items-start gap-3">
          <BookOpen className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Article Summary</h3>
            <p className="text-gray-700 leading-relaxed">{quizData.summary}</p>
          </div>
        </div>
      </div>

     
      {showResults && (
        <div className="card bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Your Score</h3>
            <div className="text-5xl font-bold text-green-600 mb-2">
              {score}/{totalQuestions}
            </div>
            <div className="text-xl text-gray-700">
              {percentage}% Correct
            </div>
            <div className="mt-4">
              {percentage >= 80 && (
                <p className="text-green-700 font-semibold">🎉 Excellent work!</p>
              )}
              {percentage >= 60 && percentage < 80 && (
                <p className="text-blue-700 font-semibold">👍 Good job!</p>
              )}
              {percentage < 60 && (
                <p className="text-orange-700 font-semibold">📚 Keep learning!</p>
              )}
            </div>
          </div>
        </div>
      )}

      
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
          Quiz Questions
        </h3>
        
        {quizData.questions.map((question, qIndex) => {
          const isCorrect = selectedAnswers[qIndex] === question.correct_answer;
          const isAnswered = selectedAnswers[qIndex] !== undefined;

          return (
            <div key={qIndex} className="card">
              <div className="mb-4">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {qIndex + 1}
                  </span>
                  <h4 className="text-lg font-semibold text-gray-800 flex-1">
                    {question.question}
                  </h4>
                </div>
              </div>

              <div className="space-y-2 ml-11">
                {question.options.map((option, oIndex) => {
                  const isSelected = selectedAnswers[qIndex] === option;
                  const isCorrectOption = option === question.correct_answer;
                  
                  let optionClass = 'p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ';
                  
                  if (showResults) {
                    if (isCorrectOption) {
                      optionClass += 'border-green-500 bg-green-50 ';
                    } else if (isSelected && !isCorrect) {
                      optionClass += 'border-red-500 bg-red-50 ';
                    } else {
                      optionClass += 'border-gray-200 bg-gray-50 ';
                    }
                  } else {
                    if (isSelected) {
                      optionClass += 'border-blue-500 bg-blue-50 ';
                    } else {
                      optionClass += 'border-gray-300 hover:border-blue-400 hover:bg-blue-50 ';
                    }
                  }

                  return (
                    <div
                      key={oIndex}
                      className={optionClass}
                      onClick={() => handleAnswerSelect(qIndex, option)}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-gray-800 font-medium">{option}</span>
                        {showResults && isCorrectOption && (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        )}
                        {showResults && isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {showResults && (
                <div className="mt-4 ml-11 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-blue-900 mb-1">Explanation:</p>
                      <p className="text-blue-800">{question.explanation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      
      <div className="flex gap-4 justify-center">
        {!showResults ? (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length !== totalQuestions}
            className="btn-primary"
          >
            Submit Quiz
          </button>
        ) : (
          <button onClick={handleReset} className="btn-primary">
            Try Again
          </button>
        )}
      </div>

      
      <div className="card bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100">
        <div className="flex items-start gap-3">
          <Tag className="w-6 h-6 text-purple-600 mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Key Concepts</h3>
            <div className="flex flex-wrap gap-2">
              {quizData.key_entities.map((entity, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white rounded-full text-purple-700 font-semibold border border-purple-200 shadow-sm"
                >
                  {entity}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      
      <div className="card bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-100">
        <div className="flex items-start gap-3">
          <LinkIcon className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Related Topics</h3>
            <div className="flex flex-wrap gap-2">
              {quizData.related_topics.map((topic, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white rounded-full text-orange-700 font-semibold border border-orange-200 shadow-sm"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

