import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState("black")

  return (
    <>
      <div className="w-full h-screen duration-200" 
      style={{backgroundColor: color}}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          <div className="flex flex-wrap justify-center gap-3 shadow-lg px-3 py-3 rounded-2xl bg-gray-300">
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Red"}} onClick={() => setColor("Red")}>Red</button>
            <button className="outline-none px-4 py-1 rounded-full text-black shadow-lg"
            style={{backgroundColor: "White"}} onClick={() => setColor("white")}>White</button>
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Black"}} onClick={() => setColor("black")}>Black</button>
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Green"}} onClick={() => setColor("green")}>Green</button>
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Pink"}} onClick={() => setColor("pink")}>Pink</button>
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Brown"}} onClick={() => setColor("brown")}>Brown</button>
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Orange"}} onClick={() => setColor("orange")}>Orange</button>
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Olive"}} onClick={() => setColor("olive")}>Olive</button>
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Purple"}} onClick={() => setColor("purple")}>Purple</button>
            <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "Blue"}} onClick={() => setColor("blue")}>Blue</button>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
