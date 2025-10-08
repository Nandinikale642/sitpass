import React from "react";
import { useParams, Link } from "react-router-dom";
import { semesterData } from "../data";

function Semester() {
  const { semId } = useParams();
  const semester = semesterData[semId];
  const subjects = semester ? semester.core : [];

  // collect option items into a flat array but keep their group name and code
  const optionGroups = semester?.options || {};
  const optionItems = Object.entries(optionGroups).flatMap(([groupName, opts]) =>
    (opts || []).map((opt) => ({ ...opt, group: groupName }))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 p-6 flex flex-col items-center">
      <h2 className="text-4xl font-extrabold text-gray-800 mb-8 tracking-tight drop-shadow-sm text-center">
        Subjects for{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Semester {semId}
        </span>
      </h2>

      <div className="w-full max-w-5xl bg-white/80 backdrop-blur-md border border-gray-200 shadow-xl rounded-3xl p-8 transition-all hover:shadow-2xl">
        {/* Core Subjects */}
        <h3 className="text-2xl font-semibold text-gray-700 mb-4">Core Subjects</h3>
        {subjects.length === 0 ? (
          <p className="text-gray-500 italic text-center mb-6">No subjects found for this semester.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {subjects.map((subject) => (
              <li key={subject}>
                <Link
                  to={`/subject/${encodeURIComponent(subject)}`}
                  className="block bg-white border border-gray-200 rounded-2xl shadow-sm 
                             text-gray-800 font-semibold text-center py-6 px-4
                             hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500 
                             hover:text-white hover:shadow-xl 
                             transition-all duration-300 transform hover:-translate-y-2"
                >
                  {subject}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* Optional Subjects */}
        {optionItems.length > 0 && (
          <>
            <h3 className="text-2xl font-semibold text-gray-700 mt-10 mb-4">Optional Courses (choose one from each group)</h3>

            <div className="grid grid-cols-1 gap-8">
              {/* For each option group, render a header and grid */}
              {Object.entries(optionGroups).map(([groupName, opts]) => (
                <div key={groupName}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-medium text-indigo-600 capitalize">
                      {groupName.replace(/([A-Z])/g, " $1")}
                    </h4>
                    <span className="text-sm text-gray-500 italic">
                      {opts.length} option{opts.length !== 1 ? "s" : ""}
                    </span>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {opts.map((opt) => (
                      <li key={opt.code}>

                        {/* Option card styled same as core, with small code badge */}
                        <Link
                          to={`/subject/${encodeURIComponent(opt.title)}`}
                          className="relative block bg-white border border-gray-200 rounded-2xl shadow-sm 
                                     text-gray-800 font-semibold text-left py-5 px-4
                                     hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500 
                                     hover:text-white hover:shadow-xl 
                                     transition-all duration-300 transform hover:-translate-y-2"
                        >
                          <div className="flex items-start justify-between">
                            <div className="pr-2">
                              <div className="text-md font-semibold">
                                {opt.title}
                              </div>
                              <div className="mt-2 text-sm text-gray-500">
                                {/* optional group label shown in smaller text for clarity */}
                                {groupName.replace(/([A-Z])/g, " $1")}
                              </div>
                            </div>

                            <div className="flex-shrink-0">
                              <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                                {opt.code}
                              </span>
                            </div>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mt-10 flex gap-4">
        <Link
          to="/dashboard"
          className="px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-xl 
                     hover:bg-gray-300 hover:shadow-md transition-all duration-300"
        >
          ⬅ Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Semester;
