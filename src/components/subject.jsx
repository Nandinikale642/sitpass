import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function Subject() {
  const { subjectName } = useParams();
  const navigate = useNavigate();

  // Feedback list for this subject
  const [feedbackList, setFeedbackList] = useState([]);

  // New feedback input state
  const [newFeedback, setNewFeedback] = useState("");

  // Load feedback from localStorage on mount or when subjectName changes
  useEffect(() => {
    const storedFeedback = localStorage.getItem("subjectFeedback");
    const feedbackData = storedFeedback ? JSON.parse(storedFeedback) : {};
    setFeedbackList(feedbackData[subjectName] || []);
  }, [subjectName]);

  // Save feedback back to localStorage
  const saveFeedback = (updatedList) => {
    const storedFeedback = localStorage.getItem("subjectFeedback");
    const feedbackData = storedFeedback ? JSON.parse(storedFeedback) : {};
    const updatedData = { ...feedbackData, [subjectName]: updatedList };
    localStorage.setItem("subjectFeedback", JSON.stringify(updatedData));
    setFeedbackList(updatedList);
  };

  // Handler to add new feedback
  const handleAddFeedback = () => {
    if (newFeedback.trim() === "") return;

    const feedbackItem = { text: newFeedback.trim(), upvotes: 0 };
    const updatedList = [...feedbackList, feedbackItem];

    saveFeedback(updatedList);
    setNewFeedback("");
  };

  // Handler to upvote feedback
  const handleUpvote = (index) => {
    const updatedList = feedbackList.map((fb, i) =>
      i === index ? { ...fb, upvotes: fb.upvotes + 1 } : fb
    );
    saveFeedback(updatedList);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 p-6 flex flex-col items-center">
      <h2 className="text-4xl font-extrabold text-gray-800 mb-10 tracking-tight drop-shadow-sm">
        Feedback for{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          {subjectName}
        </span>
      </h2>

      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-md border border-gray-200 shadow-xl rounded-3xl p-8 transition-all hover:shadow-2xl">
        {feedbackList.length === 0 ? (
          <p className="text-gray-500 italic text-center">
            No feedback yet. Be the first to add!
          </p>
        ) : (
          <ul className="space-y-4">
            {feedbackList.map((fb, idx) => (
              <li
                key={idx}
                className="flex justify-between items-center bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all"
              >
                <span className="text-gray-700 font-medium">{fb.text}</span>
                <button
                  onClick={() => handleUpvote(idx)}
                  className="px-4 py-2 bg-blue-500 text-white text-sm font-semibold rounded-lg 
                             hover:bg-blue-600 active:scale-95 transition-all shadow-sm"
                >
                  👍 {fb.upvotes}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8">
          <textarea
            rows={3}
            placeholder="Share your thoughts..."
            value={newFeedback}
            onChange={(e) => setNewFeedback(e.target.value)}
            className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none 
                       focus:ring-2 focus:ring-blue-400 bg-white/90 placeholder-gray-400
                       transition-all shadow-sm"
          />
          <button
            onClick={handleAddFeedback}
            className="mt-4 w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white 
                       font-semibold rounded-xl hover:opacity-90 active:scale-95 
                       shadow-md transition-all duration-300"
          >
            Submit Feedback
          </button>
        </div>
      </div>

      <div className="flex space-x-4 mt-8">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition shadow-sm font-medium"
        >
          ⬅ Back to Semester
        </button>

        <Link
          to="/dashboard"
          className="px-5 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition shadow-sm font-medium"
        >
          🏠 Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
