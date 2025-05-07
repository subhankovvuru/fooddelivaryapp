import React, { useState,useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from "react-router-dom"
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import Placeorder from './pages/PlaceOrder/Placeorder'
import Footter from './components/Footter/Footter'
import Dashboard from './components/Dashboard/Dashboard'
import  Login  from './components/Login/Login'
import  SignUp  from './components/SignUp/SignUp'
import { Navigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { author } from './components/Firebase/Firebase'

const App = () => {


  const [user,setUser] = useState()

  useEffect(()=>{
    const loggedin = onAuthStateChanged(author,(x)=>{
      setUser(x)
    })

    return ()=>loggedin()

  },[])

  return (
<div>

<div className='app'>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/order" element={<Placeorder/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<SignUp/>} />
        <Route path='/Dashboard' element={user ? <Dashboard/> : <Navigate to={"/login"}/>}/>


      </Routes>
     
    </div>
    
     <Footter/>
</div>
   
  )
}

export default App