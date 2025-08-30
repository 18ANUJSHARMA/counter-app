import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  function increment() {
    setCount(count + 1);
  }
  function decrement(){
    setCount(count - 1);
  }
  function reset(){
    setCount(0);
  }


  return (
    <>
      <h1>Counter App</h1>
      <p>count : {count}</p>
      <div className="buttons">
      <button onClick={increment}>➕ Increment</button>
      <button onClick={decrement}>➖ Decrement</button>
      <button onClick={reset}>🟢 Reset</button>
      </div>
    </>
  )
}

export default App
