import React, { useState } from 'react'
import './App.css'

function App() {
  const [counter, setCounter] = useState(0);

  const changeCounter = (feature) => {
    if(feature === 'up') {
      setCounter(counter + 1);
    } else {
      counter > 0 ? setCounter(counter - 1) : null;
    }
  }
  return (
    <div className='card'>
      <h1>Counter App</h1>
      <h1>{counter}</h1>
      <button onClick={()=> { changeCounter('down')}}>Down</button>
      <button onClick={()=> { changeCounter('up')}}>Up</button>
    </div>
  )
}

export default App