import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
const [form, setform] = useState({email:"",phone:""})

  const handleChange=(e) => {
 setform({...form,[e.target.name]:e.target.value})
 console.log(form)
  }
  
  return (
    <>
    <input type="text" name='email' value={form.email} onChange={handleChange} />
    <input type="text" name='phone' value={form.phone} onChange={handleChange} />

    </>
  )
}

export default App
