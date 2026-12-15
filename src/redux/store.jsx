import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartslice";

const store = configureStore({

    reducer: {
        cart: cartReducer
    }

});
// Save Redux cart changes to localStorage
store.subscribe(() => {
    const cart = store.getState().cart.items;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
});

export default store;