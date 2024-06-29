import { MODIFY_CART, IN_CART } from './types';
import AsyncStorage from '@react-native-community/async-storage';

export const getCartData = () => async (dispatch) => {
  try {
    const cartData = await AsyncStorage.getItem('cartData');
    if (cartData) {
      const parseDate = JSON.parse(cartData);
      dispatch({ type: MODIFY_CART, payload: parseDate.products, price: parseDate.price });
    }
  }
  catch (error) {

  }
}

export const modifyCart = (products, price) => async (dispatch, store) => {
  dispatch({ type: MODIFY_CART, payload: products, price });
  await AsyncStorage.removeItem('cartData');
  await AsyncStorage.setItem('cartData', JSON.stringify({ products: products, price: price }));
};

export const isInCart = (value) => async (dispatch, store) => {
  dispatch({ type: IN_CART, payload: value });
}

export const clearCart = () => async (dispatch, stote) => {
  dispatch({ type: MODIFY_CART, payload: [], price: 0 });
  await AsyncStorage.removeItem('cartData');
}