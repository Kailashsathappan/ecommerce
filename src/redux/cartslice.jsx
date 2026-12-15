import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({

    name: "cart",

    initialState: {
        items: JSON.parse(localStorage.getItem("cart") || "[]")
    },

    reducers: {

        // Add product to cart
        addToCart: (state, action) => {

            const existingItem = state.items.find(
                (item) => item._id === action.payload._id
            );

            if (existingItem) {
                if (existingItem.quantity < existingItem.Stock) {
                    existingItem.quantity += 1;
                }
            } else {
                state.items.push({
                    ...action.payload,
                    quantity: 1
                });
            }
        },

        increment: (state, action) => {

            const item = state.items.find(
                (item) => item._id === action.payload
            );

            if (item && item.quantity < item.Stock) {
                item.quantity += 1;
            }
        },

        decrement: (state, action) => {

            const item = state.items.find(
                (item) => item._id === action.payload
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
            else if (item && item.quantity === 1) {
                state.items = state.items.filter(
                    (item) => item._id !== action.payload
                );
            }
        },
        removeCart: (state, action) => {

            state.items = state.items.filter(
                (item) => item._id !== action.payload
            );
        },
        clearCart: (state) => {
            state.items = [];
        }
    }
});

export const {
    addToCart,
    increment,
    decrement,
    removeCart,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;