import React from 'react';
import './ShoppingCart.css'; 
import { useDispatch, useSelector } from 'react-redux';
import { removeItemFromCart, clearCart, increaseItemQuantity, decreaseItemQuantity } from './CartSlice'; // Assuming you have action creators for increasing and decreasing item quantity

const ShoppingCart = () => {


// useDispatch is used to dispatch actions, and useSelector is used to extract data from the Redux store.
// Redux Hooks: The component uses useDispatch and useSelector hooks from react-redux to interact with the Redux store. useDispatch is used to dispatch actions, and useSelector is used to extract data from the Redux store.
// State Retrieval: cartItems variable retrieves the array of items from the Redux store's state by selecting state.cart.cartItems. totalAmount calculates the total amount by iterating through cartItems and multiplying each item's price by its quantity, then summing them up.
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.cartItems);
  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);


// Event Handlers: handleRemoveItem dispatches the removeItemFromCart action with the ID of the item to be removed. 
// handleClearCart dispatches the clearCart action to clear all items from the cart. 
// handleIncreaseQuantity dispatches the increaseItemQuantity action to increase the quantity of a specific item.
// handleDecreaseQuantity dispatches the decreaseItemQuantity action to decrease the quantity of a specific item.
  const handleRemoveItem = itemId => {
    dispatch(removeItemFromCart(itemId));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleIncreaseQuantity = itemId => {
    dispatch(increaseItemQuantity(itemId));
  };

  const handleDecreaseQuantity = itemId => {
    dispatch(decreaseItemQuantity(itemId));
  };








return (
    <>
    <div className="shopping-cart">
      <h2 className="shopping-cart-title">Shopping Cart</h2>

  {/* Rendering: The component renders a shopping cart UI, listing each item in the cart along within <ul> tag with class name cart-items with its name, price, quantity controls (buttons to increase or decrease quantity), and a remove button for each item. The total amount is displayed below the cart if it is greater than 0. */}
      <ul className="cart-items">
       {cartItems.map(item => (
            <li key={item.id} className="cart-item">
              <span>{item.name} - ${item.price}</span>
              <div className="quantity-controls">
                <button onClick={() => handleDecreaseQuantity(item.id)}>-</button>
                <span> {item.quantity}</span>
                <button onClick={() => handleIncreaseQuantity(item.id)}>+</button>
              </div>
              <button className="remove-item-btn" onClick={() => handleRemoveItem(item.id)}>Remove</button>
            </li>
          ))}
      </ul>


      {/* A button labeled Clear Cart is provided to remove all items from the cart when clicked. It triggers the handleClearCart function. */}
      {/* if products have been added then only display totalAmount else renders nothing. */}
      <button className="clear-cart-btn" onClick={handleClearCart}>Clear Cart</button>


      {/* If totalAmount is truthy, a nested div element is rendered. This nested div contains a string ‘The total amount is {totalAmount}’, where {totalAmount} is intended to be the value of the totalAmount variable interpolated into the string. */}
      {/* The result of the ternary operation is rendered inside the outer div element. */}
      <div>{totalAmount ? <div>'The total amount is {totalAmount}</div> : ''}</div>
      
    </div>
  
    </>
  );
};

export default ShoppingCart;
