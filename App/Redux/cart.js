import AsyncStorage from '@react-native-community/async-storage';
import { createSlice } from "@reduxjs/toolkit";
import i18next from 'i18next';
import { reduxNavigate, reduxPop } from '../Navigation/NavigationRef';
import { addCarToCartApi, clearCarFromCartApi, getCarForCartApi } from '../Utils/api';
import ShowMessage from '../Utils/ShowMessage';
import { store } from "./store";

const cartReducer = createSlice({
  name: "cart",
  initialState: {
    cartDetails: {},
    cartOptions: {},
    productsCount: 0,
    discountCode: '',
    paymentMethod: null,
  },
  reducers: {
    setCartDetails: (state, action) => {
      state.cartDetails = action.payload;
    },
    setProductsCount: (state, action) => {
      state.productsCount = action.payload;
    },
    setModifyCart: (state, action) => {
      state.cartDetails = action.payload?.cartDetails;
      state.productsCount = 1;
      state.cartOptions = action.payload?.cartOptions;
    },
    setModifyCartOptions: (state, action) => {
      state.cartOptions = action.payload;
    },
    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
    },
    setClearCart: (state, action) => {
      state.cartDetails = {};
      state.productsCount = 0;
      state.inCart = false;
      state.discountCode = '';
      state.paymentMethod = null;
      state.cartOptions = {};
    }
  }
});

export const handleAddToCart = async (product, inlineAddons = null) => {
  try {
    // Not logged in
    if (!store.getState().auth.token) {
      reduxNavigate("LoginModal");
      return;
    }
    // Is the same product, show already in cart
    if (store.getState().cart.productsCount > 0 && store.getState().cart.cartDetails.car.id === product.id) {
      if (inlineAddons) {
        let response = await modifyCart({ car: product.id, addons: inlineAddons });
        if (response) {
          reduxNavigate('AddToCartSuccessModal', { edit: true });
        }
        return;
      }
      ShowMessage(i18next.t('productExists'), 'info');
      return;
    }
    // Another product is chosen in place if the one in cart (Replace)
    if (store.getState().cart.productsCount > 0 && store.getState().cart.cartDetails.car.id !== product.id) {
      await new Promise((resolve) => {
        reduxNavigate("AddToCartSuccessModal", { replace: true, addOnConfirm: resolve });
      });
      reduxPop();
      if (inlineAddons) {
        let response = await modifyCart({ car: product.id, addons: inlineAddons });
        if (response) {
          reduxNavigate('AddToCartSuccessModal');
        }
        return;
      }
      if (product.addons && product.addons.length > 0) {
        let propsAddons = await new Promise((resolve) => {
          reduxNavigate("AddonsModal", { car: product, onConfirm: resolve })
        });
        reduxPop();
        let response = await modifyCart({car: product.id, addons: propsAddons });
        if (response) {
          reduxNavigate('AddToCartSuccessModal');
        }
        return;
      }
      // If no addons
      let response = await modifyCart({ car: product.id });
      if (response) {
        reduxNavigate('AddToCartSuccessModal');
      }
      return;
    }
    // If cart is empty
    if (inlineAddons) {
      let response = await modifyCart({ car: product.id, addons: inlineAddons });
      if (response) {
        reduxNavigate('AddToCartSuccessModal');
      }
      return;
    }
    if (product.addons && product.addons.length > 0) {
      let propsAddons = await new Promise(resolve => {
        reduxNavigate("AddonsModal", { car: product, onConfirm: resolve });
      });
      reduxPop();
      let response = await modifyCart({ car: product.id, addons: propsAddons });
      if (response) {
        reduxNavigate('AddToCartSuccessModal');
      }
      return;
    }
    // If no addons
    let response = await modifyCart({ car: product.id });
    if (response) {
      reduxNavigate('AddToCartSuccessModal');
    }
    return;
  }
  catch (error) {
    console.log("ERROR ::: ", error);
    ShowMessage(error, 'fail');
  }
}

export const getCartData = async () => {
  try {
    const response = await getCarForCartApi();
    console.log("GET INITIAL CART::: ", response);
    if (response.data) {
      store.dispatch(setModifyCart({ cartDetails: response.data.cartDetails, cartOptions: response.data.cartOptions }));
    }
  }
  catch (error) {
    console.log("GET INITITAL CART DATA ERROR:::: ", error);
  }
}

export const modifyCart = async (data) => {
  try {
    // console.log("BODY CART:::: ", data);
    const response = await addCarToCartApi(data);
    console.log("RESPONSE ADD TO CART:::: ", response);
    store.dispatch(setModifyCart({ cartDetails: response.data.cartDetails, cartOptions: response.data.cartOptions }));
    return response;
  }
  catch (error) {
    console.log("MODIFY CART ERROR::: ", error);
    throw error;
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

export const { setCartDetails, setProductsCount, setModifyCart, setModifyCartOptions, setPaymentMethod, setClearCart } = cartReducer.actions;
export default cartReducer.reducer;