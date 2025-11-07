import React, { useState } from 'react';
import { Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { generateQuiz } from '../services/api';
import QuizDisplay from '../components/QuizDisplay';

export default function GenerateQuizTab() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [quizData, setQuizData] = useState(null);

  const validateUrl = (url) => {
    return url.includes('wikipedia.org/wiki/') && url.startsWith('http');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setQuizData(null);

    if (!validateUrl(url)) {
      setError('Please enter a valid Wikipedia article URL (e.g., https://en.wikipedia.org/wiki/...)');
      return;
    }

    setLoading(true);

    try {
      const result = await generateQuiz(url);
      setQuizData(result.quiz_data);
      setUrl(''); 
    } catch (err) {
      setError(err.message || 'Failed to generate quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const exampleUrls = [
    'https://en.wikipedia.org/wiki/Artificial_intelligence',
    'https://en.wikipedia.org/wiki/Quantum_computing',
    'https://en.wikipedia.org/wiki/Climate_change',
  ];

  const handleExampleClick = (exampleUrl) => {
    setUrl(exampleUrl);
    setError('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Sparkles className="w-10 h-10 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-800">
            Generate AI-Powered Quiz
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Transform any Wikipedia article into an engaging, educational quiz powered by AI.
          Simply paste a Wikipedia URL and let our AI create a comprehensive quiz for you!
        </p>
      </div>

      
      <div className="card max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="wiki-url" className="block text-sm font-semibold text-gray-700 mb-2">
              Wikipedia Article URL
            </label>
            <input
              id="wiki-url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://en.wikipedia.org/wiki/..."
              className="input-field"
              disabled={loading}
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !url}
            className="btn-primary w-full"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Quiz...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                Generate Quiz
              </span>
            )}
          </button>
        </form>

        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm font-semibold text-gray-700 mb-3">Try these examples:</p>
          <div className="flex flex-wrap gap-2">
            {exampleUrls.map((exampleUrl, index) => (
              <button
                key={index}
                onClick={() => handleExampleClick(exampleUrl)}
                disabled={loading}
                className="text-sm px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg border border-blue-200 transition-colors duration-200 disabled:opacity-50"
              >
                {exampleUrl.split('/wiki/')[1].replace(/_/g, ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      
      {loading && (
        <div className="card max-w-3xl mx-auto">
          <div className="text-center py-12 space-y-4">
            <div className="flex justify-center">
              <div className="relative">
                <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
                <Sparkles className="w-8 h-8 text-yellow-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse-glow" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-gray-800">Creating Your Quiz...</h3>
              <p className="text-gray-600">
                Our AI is analyzing the article and generating questions. This may take a moment.
              </p>
            </div>
            <div className="flex justify-center gap-2 pt-4">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        </div>
      )}

      
      {quizData && !loading && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <QuizDisplay quizData={quizData} />
        </div>
      )}
    </div>
  );
}

