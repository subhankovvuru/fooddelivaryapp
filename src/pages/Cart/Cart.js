import React, { useContext } from 'react';
import "./Cart.css";
import { StoreContext } from '../../context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, food_list, removeFromCart,getTotalCartAmount } = useContext(StoreContext);

  const navigate=useNavigate()

  // Correctly calculating the subtotal
  const subTotal = food_list.reduce((acc, item) => {
    return acc + (item.price * (cartItems[item.id] || 0));
  }, 0);

  const deliveryFee = 2; // Fixed Delivery Fee
  const total = subTotal + deliveryFee; // Total Amount

  return (
    <div className='cart'>
      <div className='cart-items'>
        <div className='cart-items-title'>
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />

        {food_list.map((x, index) => {
          if (cartItems[x.id] > 0) {
            return (
              <div className='cart-items-title-items' key={x.id}>
                <img src={x.image} alt='' />
                <p>{x.name}</p>
                <p>${x.price}</p>
                <p>{cartItems[x.id]}</p>
                <p>${(x.price * cartItems[x.id]).toFixed(2)}</p>
                <button onClick={() => removeFromCart(x.id)}>Remove</button>
              </div>
            );
          } else {
            return null;
          }
        })}

      </div>

      {/* Cart Bottom Section */}
      <div className='cart-bottom'>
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
        <button onClick={()=>navigate("/order")}>PROCEED TO CHECKOUT</button>
      </div>
      <div className='cart-promocode'>
        <div>
          <p>if u have a promo code, Enter it here</p>
          <div className='cart-promocode-input'>
            <input type='text' placeholder='promo code' />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
