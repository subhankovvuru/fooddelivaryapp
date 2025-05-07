import React, { useContext } from 'react'
import "./PlaceOrder.css"
import { StoreContext } from '../../context/StoreContext'

const Placeorder = () => {


  const {getTotalCartAmount}=useContext(StoreContext)
  return (
    <form className='place-order'>
      <div className='place-order-left'>
        <p className='title'>Delivary Information</p>
        </div>
        <div className='multi-feilds'>
          <input type='text' placeholder='First Name' />
          <input type='text' placeholder='Last Name' />
        </div>
        <input type='email' placeholder='email address' />
        <input type='text' placeholder='Street' />
        <div className='multi-feilds'>
          <input type='text' placeholder='city' />
          <input type='text' placeholder='state' />
        </div>
        <div className='multi-feilds'>
          <input type='text' placeholder='Zip code' />
          <input type='text' placeholder='country' />
        </div>
        <input type='text' placeholder='phone' />


      <div className='place-order-right'>
      <div className='cart-total'>
          <h2>Cart Totals</h2>
        </div>
        <div className='cart-total-details'>
          <p>SubTotal</p>
          <p>${getTotalCartAmount()}</p> {/* Dynamically calculated */}
        </div>
        <div className='cart-total-details'>
          <p>Delivery Fee</p> {/* Fixed text */}
          <p>${getTotalCartAmount()===0?0:2}</p>
        </div>
        <hr />
        <div className='cart-total-details'>
          <b>Total</b>
          <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b> {/* Total amount */}
        </div>
        <button >PROCEED TO PAYMENT</button>
      </div>
       
      

    </form>
  )
}

export default Placeorder