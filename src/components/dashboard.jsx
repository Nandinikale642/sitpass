import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const semesters = Array.from({ length: 8 }, (_, i) => i + 1); // 1 to 8

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 flex flex-col items-center justify-center p-6">
      <h2 className="text-4xl font-extrabold text-gray-800 mb-10 drop-shadow-sm tracking-tight">
        Select Your Semester
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-4xl">
        {semesters.map((sem) => (
          <Link
            key={sem}
            to={`/semester/${sem}`}
            className="bg-white/80 backdrop-blur-md border border-gray-200 
                       shadow-md rounded-2xl p-8 text-center text-xl font-semibold text-gray-700
                       hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500 hover:text-white
                       hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-2"
          >
            Semester {sem}
          </Link>
        ))}
      </div>

      <footer className="mt-12 text-gray-500 text-sm">
        © {new Date().getFullYear()} SIT Pass Portal
      </footer>
    </div>
  );
}

export default Dashboard;
