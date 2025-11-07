import React, { useState } from 'react';
import { Sparkles, History, Brain } from 'lucide-react';
import GenerateQuizTab from './tabs/GenerateQuizTab';
import HistoryTab from './tabs/HistoryTab';

function App() {
  const [activeTab, setActiveTab] = useState('generate');

  return (
    <div className="min-h-screen">
     
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                AI Wiki Quiz Generator
              </h1>
              <p className="text-sm text-gray-600">
                Transform Wikipedia articles into engaging quizzes
              </p>
            </div>
          </div>
        </div>
      </header>

     
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('generate')}
              className={`tab-button ${
                activeTab === 'generate' ? 'tab-active' : 'tab-inactive'
              }`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Generate Quiz
              </span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`tab-button ${
                activeTab === 'history' ? 'tab-active' : 'tab-inactive'
              }`}
            >
              <span className="flex items-center gap-2">
                <History className="w-5 h-5" />
                History
              </span>
            </button>
          </div>
        </div>
      </div>

     
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'generate' ? <GenerateQuizTab /> : <HistoryTab />}
      </main>

    
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>
              Built with ❤️ using React and FastAPI
            </p>
            <p className="mt-1 text-xs text-gray-500">
              © 2025 AI Wiki Quiz Generator. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

