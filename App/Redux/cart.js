import AsyncStorage from '@react-native-community/async-storage';
import { createSlice } from "@reduxjs/toolkit";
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
    setDiscountCode: (state, action) => {
      state.discountCode = action.payload;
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
    const cartData = await AsyncStorage.getItem('cartData');
    const discount = await AsyncStorage.getItem('DiscountCode');
    if (cartData) {
      const parseDate = JSON.parse(cartData);
      store.dispatch(setModifyCart({ products: parseDate.products, price: parseDate.price }));
    }
    if (discount) {
      store.dispatch(setDiscountCode(JSON.parse(discount)));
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

export const setDiscountCodeStorage = async (code) => {
  try {
    store.dispatch(setDiscountCode(code));
    await AsyncStorage.removeItem('DiscountCode');
    await AsyncStorage.setItem('DiscountCode', JSON.stringify(code));
  }
  catch (error) {
    return false;
  }
}

export const clearCart = async () => {
  store.dispatch(setClearCart());
  await AsyncStorage.removeItem('cartData');
  await AsyncStorage.removeItem('DiscountCode');
}

export const { setProducts, setPrice, setProductsCount, setModifyCart, setPaymentMethod, setDiscountCode, setClearCart } = cartReducer.actions;
export default cartReducer.reducer;