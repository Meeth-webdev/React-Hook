import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import User from './components/User'

function App() {
  const [count, setCount] = useState(0)
  
  const router=createBrowserRouter([
    {path:"/",
    element:<>  <Navbar/> <Home/></>
    },
    {
      path:"/login",
      element:<>  <Navbar/> <Login/></>
    },
    {
      path:"/user/:username",
      element:<>  <Navbar/> <User/></>
    },
    
])

  return (
    <>

    <RouterProvider router={router}/>

    </>
  )
}

export default App
