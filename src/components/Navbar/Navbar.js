import React, { useContext } from 'react'
import "./Navbar.css"
import { assets } from "../../assets/assets"
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const Navbar = ({setShowLogin}) => {
    const [menu,setMenu]=useState("Home")

    const {getTotalCartAmount}=useContext(StoreContext)

    const navigate=useNavigate()


    return (
        <div className='navbar'>
            <Link to='/'><img src={assets.logo} alt='' className='logo' /></Link>
            <ul className='navbar-menu'>
                <Link to='/'  onClick={()=>setMenu("Home")} className={menu==="Home"?"active":""}>Home</Link>
                <a href='#explore-menu' onClick={()=>setMenu("Menu")} className={menu==="Menu"?"active":""}>Menu</a>
                <a href='#app-download' onClick={()=>setMenu("Mobile-app")} className={menu==="Mobile-app"?"active":""}>Mobile-app</a>
                <a href='#footter' onClick={()=>setMenu("Contact us")} className={menu==="Contact us"?"active":""}>Contact us</a>
            </ul>
            <div className='navbar-right'>
                <img src={assets.search_icon} alt='' />
                <div className='navbar-seacrh-icon'>    
                    <Link to='/cart'><img src={assets.basket_icon} alt='' /></Link>
                    <div className={getTotalCartAmount()===0?"":"dot"}></div>
              
                </div>

                <button onClick={()=>navigate("/login")} >Login</button>
                <button onClick={()=>navigate("/signup")}>SignUp</button>
            </div>
        </div>
    )
}

export default Navbar