import { Link } from "react-router-dom";

function Intro() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 text-gray-100 px-6 py-12">
      <div className="max-w-5xl mx-auto bg-white/5 p-10 rounded-xl shadow-2xl backdrop-blur-md border border-white/10">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-center text-white">
          SitPass 
        </h1>

        <p className="text-lg sm:text-xl text-center mb-10 text-gray-300 leading-relaxed">
          A centralized platform for students to explore semester subjects, view curated senior feedback, and prepare thoroughly for placements.
        </p>

        {/* Features Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-white border-b border-gray-700 pb-2">Key Features</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300 pl-5">
            <li>Navigate subjects semester-wise (1st to 8th)</li>
            <li>View placement-related feedback from seniors</li>
            <li>Access subject-specific interview tips and advice</li>
          </ul>
        </div>

        {/* How It Works Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-white border-b border-gray-700 pb-2">How It Works</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-300 pl-5">
            <li>Select your current semester to view relevant subjects</li>
            <li>Click on a subject to read senior experiences</li>
            <li>Explore real interview questions and preparation tips</li>
            <li>Contribute your own feedback or upvote existing ones</li>
            <li>Admins manage and moderate content across the platform</li>
          </ol>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Link
            to="/dashboard"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition duration-300 shadow-md"
          >
            START
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Intro;
