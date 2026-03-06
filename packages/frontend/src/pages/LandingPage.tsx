import React from 'react';
import { useNavigate } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      {/* Navigation */}
      <nav className="bg-blue-900 shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Pro Platform</h2>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/auth/login')}
              className="px-6 py-2 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/auth/signup')}
              className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Pro Platform</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Professional project management with real-time collaboration
            </p>
            <p className="text-lg mb-8 opacity-80">
              Streamline your workflow, collaborate with your team, and deliver projects on time.
            </p>
            <div className="space-x-4">
              <button
                onClick={() => navigate('/auth/signup')}
                className="px-8 py-3 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition inline-block"
              >
                Get Started
              </button>
              <button
                onClick={() => navigate('/auth/login')}
                className="px-8 py-3 border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white hover:text-blue-600 transition inline-block"
              >
                Sign In
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-6">
            <div className="bg-blue-700 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">📊 Real-time Dashboard</h3>
              <p className="text-lg opacity-90">Track all your projects and tasks in one place with live updates.</p>
            </div>
            <div className="bg-blue-700 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">👥 Team Collaboration</h3>
              <p className="text-lg opacity-90">Invite team members, assign tasks, and work together seamlessly.</p>
            </div>
            <div className="bg-blue-700 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">⚡ Issue Tracking</h3>
              <p className="text-lg opacity-90">Manage issues, track progress, and keep your team synchronized.</p>
            </div>
            <div className="bg-blue-700 p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-2">💬 Comments & Discussions</h3>
              <p className="text-lg opacity-90">Discuss issues directly with inline comments and updates.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-blue-900 mt-20 py-8">
        <div className="container mx-auto px-4 text-center opacity-75">
          <p>&copy; 2025 Pro Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
