import { MODIFY_CART, IN_CART } from '../actions/types';

const INITIAL_STATE = {
  products: [],
  price: 0,
  productsCount: 0,
  inCart: false,
};

const reducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case MODIFY_CART:
      return {
        ...state,
        products: action.payload,
        productsCount: action.payload.length,
        price: action.price,
      };
    case IN_CART:
      return {
        ...state,
        inCart: action.payload,
      };
    default:
      return state;
  }
};

export default reducer;
