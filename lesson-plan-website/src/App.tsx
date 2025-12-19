import React from 'react'

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">
              Lesson Plan Website
            </h1>
            <nav className="flex space-x-4">
              <button className="text-gray-600 hover:text-gray-900">Login</button>
              <button className="btn-primary">Sign Up</button>
            </nav>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to Lesson Plan Website
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Create, manage, and download professional lesson plans
          </p>
          <button className="btn-primary text-lg px-6 py-3">
            Get Started
          </button>
        </div>
      </main>
    </div>
  )
}

export default App