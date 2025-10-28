import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
function App() {
  const [count, setCount] = useState(0)
useEffect(() => {
alert("Welcome to my page")
}, [count])

  return (
    <> 
        <Navbar color={"cyan"}/>
    <div>
      The count is {count}
      <button onClick={() => {
        setCount(count+1)
      }
      }>Update button</button>
    </div>

    </>
  )
}

export default App
