import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { questions = [], selectedOptions = {} } = location.state || {};

  const calculateScore = () => {
    let score = 0;
    questions.forEach((question, index) => {
      if (selectedOptions[index] === question.correctAnswerIndex) {
        score++;
      }
    });
    return score;
  };

  const score = calculateScore();
  const totalQuestions = questions.length;

  const handleRestart = () => {
    navigate('/quiz');
  };

  if (!location.state) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-semibold mb-4">No quiz results found</h2>
        <button
          onClick={() => navigate('/quiz')}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Start a New Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Quiz Results</h2>
        <p className="text-lg">
          You scored <span className="font-bold">{score}</span> out of{' '}
          <span className="font-bold">{totalQuestions}</span>
        </p>
      </div>

      <div className="results-details space-y-6 mb-8">
        {questions.map((question, index) => {
          const userAnswerIndex = selectedOptions[index];
          const isCorrect = userAnswerIndex === question.correctAnswerIndex;
          
          return (
            <div
              key={index}
              className={`p-4 rounded-md border ${
                isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
              }`}
            >
              <h3 className="font-semibold mb-2">
                {index + 1}. {question.text}
              </h3>
              
              <div className="space-y-1 ml-4">
                <div className="text-green-600">
                  Correct answer: {question.options[question.correctAnswerIndex]}
                </div>
                
                {userAnswerIndex !== undefined && (
                  <div className={isCorrect ? 'text-green-600' : 'text-red-600'}>
                    Your answer: {question.options[userAnswerIndex]}
                  </div>
                )}
                
                {userAnswerIndex === undefined && (
                  <div className="text-red-600">You did not answer this question.</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <button
          onClick={handleRestart}
          className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
};

export default Results;