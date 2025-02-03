import AsyncStorage from '@react-native-community/async-storage';
import { createSlice } from "@reduxjs/toolkit";
import { addCarToCartApi, clearCarFromCartApi, getCarForCartApi } from '../Utils/api';
import { store } from "./store";

const cartReducer = createSlice({
  name: "cart",
  initialState: {
    products: [],
    price: 0,
    productsCount: 0,
    discountCode: '',
    paymentMethod: null,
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
    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
    },
    setClearCart: (state, action) => {
      state.products = [];
      state.price = 0;
      state.productsCount = 0;
      state.inCart = false;
      state.discountCode = '';
      state.paymentMethod = null;
    }
  }
});

export const getCartData = async () => {
  try {
    const response = await getCarForCartApi();
    if (response.data) {
      console.log("RESPONSE CART::: ", response.data);
      store.dispatch(setModifyCart({ products: [response.data.car], price: response.data.car.price }));
    }
  }
  catch (error) {
    console.log("GET CART DATA ERROR:::: ", error);
  }
}

export const modifyCart = async (products, price) => {
  try {
    store.dispatch(setModifyCart({ products: products, price: price }));
    const response = await addCarToCartApi({ car: products[0].id });
    return true;
  }
  catch (error) {
    console.log("MODIFY CART ERROR::: ", error);
    return false;
  }
};

export const clearCart = async () => {
  try {
    store.dispatch(setClearCart());
    clearCarFromCartApi();
  }
  catch (error) {
    console.log("CLEAR CART ERROR::: ", error);
  }
}

export const { setProducts, setPrice, setProductsCount, setModifyCart, setPaymentMethod, setClearCart } = cartReducer.actions;
export default cartReducer.reducer;