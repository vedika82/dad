// You need to apply logic for Redux toolkit to ensure that when you click the Add to Cart button to add a product to the cart, the information of product quantity entered by you should be available globally to any component.


import { createSlice } from '@reduxjs/toolkit';
// Now initialize CartSlice with one createSlice Redux Toolkit function. You need to install @reduxjs/toolkit and react-redux as a third-party module. For this lab, you do not need to install it separately as it is already provided in the package.json file and createSlice is a utility function provided by Redux Toolkit, a library built on top of Redux. It simplifies the process of creating Redux slices, which are portions of the Redux state, along with associated action creators and reducers.

    const initialState = ({
    cartItems:[],
    });

    //  You need to install @reduxjs/toolkit and react-redux as a third-party module. For this lab, you do not need to install it separately as it is already provided in the package.json file and createSlice is a utility function provided by Redux Toolkit, a library built on top of Redux. It simplifies the process of creating Redux slices, which are portions of the Redux state, along with associated action creators and reducers.
    const CartSlice = createSlice({
        // You call createSlice with an object containing configuration options for your slice.
        
        name:'cart',  //defines intial name of your slice
        initialState, //an object representing the initial state of slice
       
        reducers:{
        // An object containing reducer functions. Each key-value pair represents a single reducer, where the key is the name of the action and the value is the reducer function.
            
        // five functions out of which two are used to handle addition and removal of products in the shopping cart, one to clear all the items at once, and other two are to increase and decrease the quantity.
           
           
        // addItemToCart:
        // This reducer function handles the action of adding an item to the cart.
        // It takes two parameters: state (current state of the slice) and action (the dispatched action containing the payload).
        // It first checks if the item already exists in the cart by searching for its ID within state.cartItems.
        // If the item exists (existingItem is true), it increases the quantity of the existing item in the cart by 1.
        // If the item doesn't exist in the cart, it adds the item to the cartItems array with a quantity of 1.
        addItemToCart(state, action) {
        const existingItem = state.cartItems.find(item => item.id === action.payload.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            state.cartItems.push({ ...action.payload, quantity: 1 });
             }
                },



        // This reducer function handles the action of removing an item from the cart.
        // It takes two parameters: state and action.
        // It updates the cartItems array by filtering out the item with the ID provided in the action payload.
        removeItemFromCart(state, action) {
        state.cartItems = state.cartItems.filter(item => item.id !== action.payload);
        },


        
        // This reducer function handles the action of clearing the entire cart.
        // It takes only the state parameter.
        // It sets the cartItems array to an empty array, effectively clearing all items from the cart.
        clearCart(state){
            state.cartItems=[];
        },



        // The function logic:
        // It finds the item in the shopping cart whose identifier (id) matches the identifier passed in the action payload.
        // If the item is found (itemToIncrease is not undefined), it increments the quantity property of that item by 1.
        // state; defines the current state
        //action: describes the action that occurred . they have additoinal data to carry out the functon in this case is id of the item to be increased
        increaseItemQuantity(state, action) {
        const itemToIncrease = state.cartItems.find(item => item.id === action.payload);
        if (itemToIncrease) {
            itemToIncrease.quantity += 1;
        }
        },


        //same for this like increase item
        decreaseItemQuantity(state, action) {
        const itemToDecrease = state.cartItems.find(item => item.id === action.payload);
        if (itemToDecrease && itemToDecrease.quantity > 1) {
            itemToDecrease.quantity -= 1;
        }
        },


    }

}
);




// You can then export these action creators and the reducer function to use in your Redux store setup and throughout your application.
    export const {
    addItemToCart,
    removeItemFromCart,
    clearCart,
    increaseItemQuantity,
    decreaseItemQuantity,
    } = CartSlice.actions;
    export default CartSlice.reducer;
