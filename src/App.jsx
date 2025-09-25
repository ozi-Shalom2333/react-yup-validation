import  { useRef, useState } from 'react'
import SignupWithPictureAndConfirm from './components/SignupWithPictureAndConfirm';

const App = () => {
  const [seconds , setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const start = () =>{
    if (intervalRef.current == null) {
      intervalRef.current = setInterval(()=>{
        setSeconds((e)=> e + 1 )
      }, 1000)
    }
  }

  const stop = () =>{
    clearInterval(intervalRef.current)
    intervalRef.current = null;
  }

  const reset = () =>{
    stop()
    setSeconds(0)
  }

  

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-black p-6 space-y-6">
        <h1 className="text-6xl font-mono text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.75)]">
          {seconds}s
        </h1>
        <div className="space-x-4">
          <button 
            onClick={start} 
            className="px-6 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-white font-semibold transition shadow-md shadow-cyan-500/50"
          >
            Start
          </button>
          <button 
            onClick={stop} 
            className="px-6 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 active:bg-gray-800 text-white font-semibold transition shadow-md shadow-gray-700/50"
          >
            Stop
          </button>
          <button 
            onClick={reset} 
            className="px-6 py-2 rounded-lg bg-red-600 hover:bg-red-500 active:bg-red-700 text-white font-semibold transition shadow-md shadow-red-500/50"
          >
            Reset
          </button>
        </div>
      </div>
      <SignupWithPictureAndConfirm/>
    </>
  )
}

export default App
