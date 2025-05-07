import React from 'react'
import "./Footter.css"
import { assets } from '../../assets/assets'

const Footter = () => {
    return (
        <div className='footter' id='footter'>
            <div className='footter-content'>
                <div className='footter-content-left'>
                    <img src={assets.logo}n alt=''/>
                    <p>© 2025 FoodieExpress. All rights reserved.</p>
                    <div className='footter-social-icons'>
                        <img src={assets.facebook_icon} alt=''/>
                        <img src={assets.twitter_icon} alt=''/>
                        <img src={assets.linkedin_icon} alt=''/>

                    </div>
                </div>
                <div className='footter-content-center'>
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivary</li>
                        <li>Privacy Policy</li>
                    </ul>

                </div>
                <div className='footter-content-right'>
                    <h2>Get In Touch</h2>
                    <ul>
                        <li>+91 990-900-2338</li>
                        <li>conatct@tamoto.cm</li>
                    </ul>

                </div>
            </div>
            <hr/>
            <p className='footter-copy-right'>
                CopyRight 2025 @tamato.com All reserveD to me
            </p>
        </div>
    )
}

export default Footter