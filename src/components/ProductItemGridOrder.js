/* eslint-disable no-shadow */
/* eslint-disable radix */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { View, Text, Navigation, Icon, Image, showInfo, SoundEffect } from '../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import ModalLogin from './Modal/ModalLogin';
import { API_ENDPOINT } from '../configs';
import { modifyCart } from '../actions/cart';
import { Favourite } from './Favourite';
import { refreshList } from '../actions/list';
import ModalDelete from './Modal/ModalDelete';
import colors from '../ui/defaults/colors';
import ModalSelectSizeColor from './Modal/ModalSelectSizeColor';

const ProductItem = props => {
  let { cartProducts, quantity, data, rtl, numberOfFree, price, priceAfterOffer, offer, token, color, size, orderDetails } = props;

  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  const notInStock = data.quantity === 0 ? true : false;
  const [image, setImage] = useState(null);

  useEffect(() => {
    const x = data.colors.filter(v => v.color === color.id);
    console.log("xxx 22222 ", x)
    setImage(x[0])
  }, [data, cartProducts, props.fav]);

  return (
    <View
      width={48}
      // height={45}
      flex={0.5} stretch
      key={props.key}
      touchableOpacity
      centerX
      mv={props.mv ? props.mv : 1.5}
      mh={props.mh ? props.mh : props.orderDetails ? 2 : 1.5}
      backgroundColor={'white'}
      elevation={2}
      style={[{ transform: rtl ? [{ scaleX: -1 }] : [] }, props.itemStyle]}
      onPress={() => {
        Navigation.push(
          {
            name: 'ProductDetails',
            passProps: {
              id: data.id ? data.id : data._id,
              color: color,
              size: size,
              onFav: fav => {
                setFav(fav);
                if (props.search) {
                  props.refreshList(['favList', 'catList']);
                } else if (props.related) {
                  props.refreshList(['favList', 'catList', 'serList']);
                } else {
                  props.refreshList(['favList']);
                }
              },
            },
          },
          false,
          props.related,
        );
      }}>

      {data.buyOneGetOne && !numberOfFree ? (
        <View
          center
          style={{
            position: 'absolute', top: 0, right: rtl ? 0 : undefined,
            left: rtl ? undefined : 0, zIndex: 1000
          }}
        >
          <Text size={5} pb={1} mv={2} ph={2} color={'white'} backgroundColor={notInStock ? 'grey' : '#EFA510'} bold>
            {`${I18n.t('Buy 1 - Get 1 Free')}`}
          </Text>
        </View>
      ) : null}

      {data.buyOneGetOne && numberOfFree ? (
        <View
          center
          style={{
            position: 'absolute', top: 0, right: rtl ? 0 : undefined,
            left: rtl ? undefined : 0, zIndex: 1000
          }}
        >
          <Text size={5} pb={1} mv={2} ph={2} color={'white'} backgroundColor={notInStock ? 'grey' : '#EFA510'} bold>
            {`${'FREE'}`}
          </Text>
        </View>
      ) : null}
      {offer && !data.buyOneGetOne ? (
        <View
          center
          backgroundColor={notInStock ? 'grey' : 'thirdly'}
          style={{
            position: 'absolute', top: 0, left: rtl ? 0 : undefined,
            right: rtl ? undefined : 0, zIndex: 1000
          }}
        >
          <Text size={6} mv={3} mh={4} color={'white'} bold>
            {`${offer}%`}
          </Text>
        </View>
      ) : null}

      {image &&
        <Image
          mv={2}
          source={{ uri: `${API_ENDPOINT}${image.images[0]}` }}
          stretch height={24}
          resizeMode={'contain'}
        >
          {notInStock ? (
            <View stretch flex center  >
              <View stretch backgroundColor={colors.white}
                style={{ opacity: 0.8, position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }}
              />
              <Text center size={7} color={colors.primary} bold mv={3}>
                {I18n.t('Not in stock')}
              </Text>
            </View>
          )
            : null}
        </Image>
      }
      <View stretch flex>
        <View stretch flex mh={3}>
          <Text
            size={7}
            bold
            color={notInStock ? 'grey' : 'black'}
            numberOfLines={1}>
            {data.name}
          </Text>
        </View>
        <View stretch flex row mh={3}>
          <View flex={0.5}>
            <Text size={7} numberOfLines={1} color={'grey'}>
              {data.unit}
            </Text>
          </View>
          <View flex={0.5} style={{ alignItems: 'flex-start' }}>
            <Text size={7} numberOfLines={1} color={'grey'}>
              {data.tradeMark.name}
            </Text>
          </View>
        </View>
        <View flex stretch row spaceBetween>
          <View stretch flex mh={3}>
            <Text
              size={7}
              bold
              numberOfLines={1}
              color={notInStock ? 'grey' : 'thirdly'}>
              {`${data.buyOneGetOne ?
                price
                : offer
                  ? price - parseInt(offer * price) / 100
                  : data.price
                } ${I18n.t('EG')}`}
            </Text>
          </View>
          {offer && !data.buyOneGetOne ? (
            // <View stretch flex mh={3}>
            <Text
              size={6}
              bold mh={3}
              style={{ textDecorationLine: 'line-through' }}
              numberOfLines={1}
              color={'grey'}>
              {`${price} ${I18n.t('EG')}`}
            </Text>
            // </View>
          ) : null}
        </View>
        {color &&
          <View flex stretch row mb={size ? 0 : 3}>
            <View flex stretch row mh={3} >
              <Text  >{`${I18n.t('color')} : `}</Text>
              <View circleRadius={6} elevation={8} backgroundColor={'#' + color.value} />

            </View>
            <View flex stretch row mh={3}>
              <Text >{`${I18n.t('quantity')} : `}</Text>
              <Text >{quantity}</Text>
            </View>
          </View>
        }
        {size &&
          <View flex stretch row mh={3} mb={3}>
            <Text >{`${I18n.t('size')} : `}</Text>
            <Text >{size.name}</Text>
          </View>
        }
      </View>
      <ModalLogin
        visible={visibleModalLogin}
        changeState={() => {
          setVisibleModalLogin(false);
        }}
      />
    </View>
  );
};

const mapStateToProps = state => {
  return {
    user: state.auth.user,
    token: state.auth.token,
    rtl: state.lang.rtl,
    cartPrice: state.cart.price,
    cartProducts: state.cart.products,
    cartCount: state.cart.productsCount,
  };
};

export default connect(
  mapStateToProps,
  { modifyCart, refreshList },
)(ProductItem);
