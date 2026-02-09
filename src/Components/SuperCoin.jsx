import React, { useEffect,useState } from 'react';
import './ProductList.css'; 
// import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart } from './CartSlice';// addItemToCart is used to get the reducer function detail to dispatch which product is added to the cart to store.js.
// import React from 'react';
import './ShoppingCart.css'; 
import { useDispatch, useSelector, } from 'react-redux';
import { removeItemFromCart, clearCart, increaseItemQuantity, decreaseItemQuantity } from './CartSlice'; // Assuming yo

const SuperCoin = () => {
  const dispatch = useDispatch();
  const [superCoins, setSuperCoins] = useState(0);
  const cartItems = useSelector(state => state.cart.cartItems);
  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
      
  
  useEffect(() => {
    // Calculate super coins based on total amount
   if (totalAmount > 100 && totalAmount <= 200) {
     setSuperCoins(10); }
    else if (totalAmount > 200 && totalAmount <= 500) {
       setSuperCoins(20);
    }
     else if (totalAmount > 500) {
       setSuperCoins(30);
    }
    else {
       setSuperCoins(0);
    }
  }, [totalAmount]);


  return (
    <div className="super-coin-container" style={{textAlign:'center'}}>
      <h2 className="super-coin-title">Super Coins</h2>
      <p className="super-coin-balance">You will earn {superCoins} super coins with this purchase</p>
    </div>
  );
};
export default SuperCoin;

