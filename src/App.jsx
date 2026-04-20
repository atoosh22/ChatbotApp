import React, { useState } from 'react'
import { IoIosSend } from "react-icons/io";

const App = () => {
  const [loading, setLoading] = useState(true)

  return (
    <div className='flex flex-col h-screen bg-gray-70'>
      
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-cyan-500 text-white p-4 shadow-lg fixed top-0 w-full z-10">
        <h1 className="text-2xl font-bold text-center">iftiinshe Chatbot</h1>
      </div>

      {/* chat container */}
      <main className='container mx-auto px-4 pt-20 pb-10 flex-1 overflow-y-auto'>
        <div className="max-w-3xl mx-auto">Hellow</div>
      </main>
   
      {/* input form */}
      <form className=' fixed bottom-0 w-full border-t border-gray-200 bg-white'>
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="flex items-center space-x-2">
            <input
              className='flex-1 gap-2 border border-gray-300 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500 px-4 py-2'
              type="text"
              placeholder='Type Your Message here'
              disabled={loading}
            />

            <button
              disabled={loading}
              className='bg-cyan-500 p-2 text-white rounded-md hover:bg-cyan-600 transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-gray-500'
            >
              <IoIosSend />
            </button>
          </div>
        </div>
      </form>

    </div>
  )
}

export default App