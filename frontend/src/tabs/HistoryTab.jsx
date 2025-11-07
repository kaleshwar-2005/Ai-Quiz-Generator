import React, { useState, useEffect } from 'react';
import { History, Eye, Trash2, Loader2, AlertCircle, Calendar, Link as LinkIcon } from 'lucide-react';
import { getQuizHistory, getQuizDetail, deleteQuiz } from '../services/api';
import Modal from '../components/Modal';
import QuizDisplay from '../components/QuizDisplay';

export default function HistoryTab() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getQuizHistory();
      setHistory(data);
    } catch (err) {
      setError(err.message || 'Failed to load quiz history');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (quizId) => {
    setLoadingQuiz(true);
    setError('');
    try {
      const data = await getQuizDetail(quizId);
      setSelectedQuiz(data);
      setModalOpen(true);
    } catch (err) {
      setError(err.message || 'Failed to load quiz details');
    } finally {
      setLoadingQuiz(false);
    }
  };

  const handleDelete = async (quizId) => {
    if (!confirm('Are you sure you want to delete this quiz?')) {
      return;
    }

    setDeletingId(quizId);
    try {
      await deleteQuiz(quizId);
      setHistory(history.filter(quiz => quiz.id !== quizId));
    } catch (err) {
      setError(err.message || 'Failed to delete quiz');
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const truncateUrl = (url, maxLength = 50) => {
    if (url.length <= maxLength) return url;
    return url.substring(0, maxLength) + '...';
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <History className="w-10 h-10 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-800">Quiz History</h1>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          View and manage all your previously generated quizzes
        </p>
      </div>

      
      {error && (
        <div className="card bg-red-50 border border-red-200">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      )}

     
      {loading && (
        <div className="card">
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading quiz history...</p>
          </div>
        </div>
      )}

      
      {!loading && history.length === 0 && (
        <div className="card">
          <div className="text-center py-12 space-y-4">
            <History className="w-16 h-16 text-gray-400 mx-auto" />
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No Quizzes Yet</h3>
              <p className="text-gray-600">
                Generate your first quiz to see it appear here!
              </p>
            </div>
          </div>
        </div>
      )}

      
      {!loading && history.length > 0 && (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Title</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">URL</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Date Generated</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {history.map((quiz) => (
                  <tr
                    key={quiz.id}
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      #{quiz.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">{quiz.title}</div>
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={quiz.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1 text-sm"
                        title={quiz.url}
                      >
                        <LinkIcon className="w-4 h-4" />
                        {truncateUrl(quiz.url)}
                      </a>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        {formatDate(quiz.date_generated)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleViewDetails(quiz.id)}
                          disabled={loadingQuiz}
                          className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors duration-200 disabled:opacity-50"
                          title="View Details"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(quiz.id)}
                          disabled={deletingId === quiz.id}
                          className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors duration-200 disabled:opacity-50"
                          title="Delete Quiz"
                        >
                          {deletingId === quiz.id ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <Trash2 className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedQuiz?.title || 'Quiz Details'}
      >
        {loadingQuiz ? (
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading quiz details...</p>
          </div>
        ) : selectedQuiz ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-gray-600 pb-4 border-b border-gray-200">
              <Calendar className="w-4 h-4" />
              <span>Generated on {formatDate(selectedQuiz.date_generated)}</span>
            </div>
            <QuizDisplay quizData={selectedQuiz.quiz_data} />
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

