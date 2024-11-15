import AsyncStorage from '@react-native-community/async-storage';
import { createSlice } from "@reduxjs/toolkit";
import { store } from "./store";

const cartReducer = createSlice({
  name: "cart",
  initialState: {
    products: [],
    price: 0,
    productsCount: 0,
  },
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    setPrice: (state, action) => {
      state.price = action.payload;
    },
    setProductsCount: (state, action) => {
      state.productsCount = action.payload;
    },
    setModifyCart: (state, action) => {
      state.products = action.payload.products;
      state.price = action.payload.price;
      state.productsCount = action.payload.products.length;
    },
    setClearCart: (state, action) => {
      state.products = [];
      state.price = 0;
      state.productsCount = 0;
      state.inCart = false;
    }
  }
});

export const getCartData = async () => {
  try {
    const cartData = await AsyncStorage.getItem('cartData');
    if (cartData) {
      const parseDate = JSON.parse(cartData);
      store.dispatch(setModifyCart({ products: parseDate.products, price: parseDate.price }));
    }
  }
  catch (error) {

  }
}

export const modifyCart = async (products, price) => {
  try {
    store.dispatch(setModifyCart({ products: products, price: price }));
    await AsyncStorage.removeItem('cartData');
    await AsyncStorage.setItem('cartData', JSON.stringify({ products: products, price: price }));
    return true;
  }
  catch (error) {
    return false;
  }
};

export const clearCart = async () => {
  store.dispatch(setClearCart());
  await AsyncStorage.removeItem('cartData');
}

export const { setProducts, setPrice, setProductsCount, setModifyCart, setClearCart } = cartReducer.actions;
export default cartReducer.reducer;