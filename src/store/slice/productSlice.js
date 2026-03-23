import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    AllProduct: [],
    cart: [],
    loading: true,
    error: null
};

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct: (state, action) => {
            state.AllProduct.push(action.payload);
        },
        removeProduct: (state, action) => {  
            state.AllProduct = state.AllProduct.filter(item => item.id !== action.payload);
        },
        addToCart: (state, action) => {
            const item = state.cart.find(i => i.id === action.payload.id);
            if (item) {
                item.quantity++;
            } else {
                state.cart.push({ ...action.payload, quantity: 1 });
            }
        },
        removeFromCart: (state, action) => {   
            state.cart = state.cart.filter(item => item.id !== action.payload);
        },
        incrementProduct: (state, action) => {   
            const item = state.cart.find(i => i.id === action.payload);
            if (item) item.quantity++;
        },
        decrementProduct: (state, action) => {
            const item = state.cart.find(i => i.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity--;
            }
        }   
    }
});

export const { 
    addProduct, 
    removeProduct, 
    addToCart, 
    removeFromCart, 
    incrementProduct, 
    decrementProduct 
} = productSlice.actions;

export default productSlice.reducer;