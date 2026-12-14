import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({

    name: "cart",

    initialState: {
        items: JSON.parse(localStorage.getItem("cart") || "[]")
    },

    reducers: {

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
        }
    }
});

export const { increment, decrement } = cartSlice.actions;

export default cartSlice.reducer;