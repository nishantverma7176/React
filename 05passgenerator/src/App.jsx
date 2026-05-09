import { useCallback, useEffect, useState, useRef} from 'react'
import './App.css'

function App() {

  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(true)
  const [charAllowed, setCharAllowed] = useState(true)
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() =>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*()_+-=~₹,./<>?;':{}|[]`"

    for(let i=1; i<=length; i++){
      let char = Math.floor(Math.random() * str.length +1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  } , [length, numberAllowed, charAllowed, setPassword])

  const copytoclipboard = useCallback(()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-700 text-white">

        <h1 className="text-white text-center my-3 text-2xl">
          Password Generator
        </h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-gray-300">

          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 text-black"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button className='bg-purple-500 hover:bg-purple-600 active:bg-purple-700 hover:scale-105 active:scale-95 transition-all duration-200 text-white px-5 py-2 rounded-lg'
          onClick={copytoclipboard}>Copy</button>

        </div>
        <div>
          <div className='flex text-sm gap-x-2'>
            <div className='flex items-center gap-x-1'>
              <input type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer' 
              onChange={(e) => {setLength(e.target.value)}}/>
              <label>Length: {length}</label>
            </div>
            <div className='flex items-center gap-x-1'>
              <input type="checkbox" 
              defaultChecked={numberAllowed}
              id='numberInput'
              onChange={()=>{
                setNumberAllowed((prev) => !prev);
              }} />
              <label htmlFor="numberInput">Numbers</label>
            </div>
            <div className='flex items-center gap-x-1'>
              <input type="checkbox" 
              defaultChecked={charAllowed}
              id='charInput'
              onChange={()=>{
                setCharAllowed((prev) => !prev);
              }} />
              <label htmlFor="charInput">Characters</label>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default App