import React from 'react'
import "./ExploreMenu.css"
import { menu_list } from '../../assets/assets'



const ExploreMenu = ({category,setCategory}) => {
    return (
        <div className='explore-menu' id='explore-menu'>
            <h1>Explore Our Menu</h1>
            <p className='explore-menu-text'>Choose from a diverse menu featuring a delectable array of dishes.Our mission is to sattisfying  your cravings and elevate your dining experience,one delicios meet at a time </p>
            <div className='explore-menu-list'>
                {menu_list.map((x, index) => {
                    return (
                        <div onClick={()=>setCategory(prev=>prev===x.menu_name?"All":x.menu_name)} key={index} className='explore-menu-list-item'>
                            <img className={category===x.menu_name?"active":""} src={x.menu_image} alt=''/>
                            <p>{x.menu_name}</p>
                        </div>
                    )

                })}
            </div>
        <hr/>
        </div>
    )
}

export default ExploreMenu