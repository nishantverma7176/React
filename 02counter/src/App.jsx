import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  let [increase, ic] = useState(0);
  const updateIc = () =>{
    if(increase != 25){
      ic(increase+1);
      ic(increase+1);
      ic(increase+1);
      ic(increase+1);
      ic(increase+1);
      
    }
    console.log(increase);
  }
  const updateDc = () =>{
    if(increase != 0){
      ic(increase-1);
    }
    console.log(increase);
  }

  return (
    <>
      <h1>Nishant Verma</h1>
      <h2>{increase}</h2>

      <br />
      <button onClick={updateIc}>Add Value</button>
      <br />
      <button onClick={updateDc}>Remove Value</button>
    </>
  )
}

export default App