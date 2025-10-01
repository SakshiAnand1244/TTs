import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import User from './User'

function App() {
  const [count, setCount] = useState(0);
  return(
    <>
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-cyan-100 to-blue-200 p-6">
      
      {/* Counter Card */}
      <div className="bg-white shadow-lg rounded-2xl p-6 w-80 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Count: <span className="text-blue-600">{count}</span>
        </h1>
        
        <div className="space-x-3">
          <button 
            onClick={() => setCount(count + 1)} 
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
          >
            Increment
          </button>
          <button 
            onClick={() => setCount(count - 1)} 
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Decrement
          </button>
        </div>
      </div>

      {/* Text Section */}
      <div className="mt-8 text-center">
        <h1 className="text-3xl font-semibold text-gray-700">Sakshi</h1>
        <p className="mt-2 text-lg bg-cyan-200 px-4 py-2 rounded-lg shadow-sm inline-block">
          speak now
        </p>
      </div>

      {/* User Component */}
      <div className="mt-6">
        <User />
      </div>
    </div>
    </>
  )
}

export default App
