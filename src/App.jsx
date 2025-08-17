import { useState } from 'react'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='font-bold underline '>Tailwindcss-demo</h1>
     <div className='text-center mt-3'>
       <button className='rounded-full px-12 py-2 text-white font-bold shadow-lg bg-red-600 mt-3 hover:bg-red-700 transition duration-300'>Subscribe</button>
     </div>
    </>
  )
}

export default App
