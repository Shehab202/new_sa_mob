/* eslint-disable react-native/no-inline-styles */
import React, {useEffect} from 'react';
import {Text, View, Image, Navigation} from '../../../ui';
import {connect} from 'react-redux';
import {API_ENDPOINT} from '../../../configs';
import LinearGradient from 'react-native-linear-gradient';

// modifyCart, cartProducts, cartPrice,

function Row(props) {
  const {data, rtl} = props;

  useEffect(() => {}, []);

  return (
    <View
      onPress={() => {
        data.product
          ? Navigation.push({
              name: 'ProductDetails',
              passProps: {
                id: data.product.id,
                onFav: fav => {},
              },
            })
          : data.category
          ? Navigation.push({
              name: 'Category',
              passProps: {id: data.category.id, name: data.name},
            })
          : null;
      }}
      style={{transform: [{scaleX: rtl ? -1 : 1}]}}
      mh={3}>
      <Image
        source={{uri: `${API_ENDPOINT}${data.image}`}}
        height={15}
        width={40}
        borderRadius={15}
        backgroundColor="secondary"
        centerX>
        <LinearGradient
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
          }}
          start={{ x: 0, y: 1 }} end={{ x: 0, y: 0.5 }}
          colors={['rgba(0,113,188,0.7)', 'rgba(1,113,188,0.1)']}
        />
        <View style={{position: 'absolute', bottom: 4, alignSlef: 'center'}}>
          <Text size={7} color="white" style={{textAlign: 'center'}}>
            {data.name}
          </Text>
        </View>
      </Image>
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
