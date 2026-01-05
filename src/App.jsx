import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [showContent, setShowContent] = useState(false);

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      
      <div className="bg-gray-800/80 backdrop-blur-md text-white p-10 rounded-xl shadow-2xl text-center w-[450px]">
        
        <h1 className="text-3xl font-bold mb-6">
          Conditional Rendering Example
        </h1>

        <button
          onClick={() => setShowContent(!showContent)}
          className="bg-white text-black px-6 py-2 rounded mb-6 hover:bg-gray-200"
        >
          {showContent ? "Hide Content" : "Show Content"}
        </button>

        {/* Conditional Rendering */}
        {showContent && (
          <div className="border border-gray-400 p-4 rounded text-sm">
            This content is displayed conditionally.
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
