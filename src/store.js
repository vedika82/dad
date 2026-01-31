//main aim of this file
// The code imports the configureStore function from @reduxjs/toolkit, used to create the Redux store.
// It also imports the reducer function, cartReducer, from the CartSlice file, assuming that you have a slice for managing the shopping cart state defined in the file.
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './Components/CartSlice';


// configureStore is invoked with an object containing the store configuration options.
// The reducer property is specified as an object where each key represents a slice of state, and each value represents the corresponding reducer function.
const store = configureStore({
  reducer: {
    // In this case, the cartReducer is associated with the cart slice of state. This means that the state managed by the cartReducer will be stored under the cart key in the Redux store.
    cart: cartReducer,
  },
});


// the configured Redux store (store) is exported from the module, making it available for use throughout the application.
export default store;