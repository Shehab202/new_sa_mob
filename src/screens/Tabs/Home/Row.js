/* eslint-disable react-native/no-inline-styles */
import React, {useEffect} from 'react';
import {Text, View, Image, Navigation} from '../../../ui';
import {connect} from 'react-redux';
import {API_ENDPOINT} from '../../../configs';

// modifyCart, cartProducts, cartPrice,

function Row(props) {
  const {data, rtl} = props;

  useEffect(() => {}, []);

  return (
    <View stretch center mv={2} pv={3} borderRadius={8} backgroundColor='secondary' onPress={() => {
      if (!data.active) {
        props.showSoonModal();
      }
      else {
        // go to category page
      }
    }}>
      <Text color="white" size={6} mt={-2}>{data.name}</Text>
    </View>
  );
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
    cartPrice: state.cart.price,
    cartProducts: state.cart.products,
    token: state.auth.token,
    user: state.auth.user,
  };
};
export default connect(
  mapStateToProps,
  {},
)(Row);
// modifyCart
