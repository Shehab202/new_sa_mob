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
  let { cartProducts, cartPrice, data, rtl, modifyCart, token, } = props;
  const [isFav, setFav] = useState(false);
  const [count, setCount] = useState(0);
  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  const notInStock = data.quantity === 0 ? true : false;
  const [visibleModalDelete, setVisibleModalDelete] = useState(false);
  const [loadingFav, setLoadingFav] = useState(false);
  const [visibleModalSelect, setVisibleModalSelect] = useState(false);

  useEffect(() => {
    if (data.favorite || props.fav) {
      setFav(true);
    } else {
      setFav(false);
    }
    let _prods = cartProducts.slice();
    let index = _prods.findIndex(x => x.product.id === data.id);
    if (index !== -1) {
      setCount(cartProducts[index].quantity);
    } else {
      setCount(0);
    }
  }, [data, cartProducts, props.fav]);

  return (
    <View
      width={48}
      // height={45}
      flex={0.5} stretch
      key={data.id}
      touchableOpacity
      centerX
      mv={props.mv ? props.mv : 1.5}
      mh={props.mh ? props.mh : props.orderDetails ? 4 : 1.5}
      backgroundColor={'white'}
      elevation={2}
      style={[{ transform: rtl ? [{ scaleX: -1 }] : [] }, props.itemStyle]}
      onPress={() => {
        Navigation.push(
          {
            name: 'ProductDetails',
            passProps: {
              id: data.id,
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

      {data.buyOneGetOne ? (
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

      {data.offer && !data.buyOneGetOne ? (
        <View
          center
          backgroundColor={notInStock ? 'grey' : 'thirdly'}
          style={{
            position: 'absolute', top: 0, left: rtl ? 0 : undefined,
            right: rtl ? undefined : 0, zIndex: 1000
          }}
        >
          <Text size={6} mv={3} mh={4} color={'white'} bold>
            {`${data.offer}%`}
          </Text>
        </View>
      ) : null}

      <Image
        mv={2}
        source={{ uri: `${API_ENDPOINT}${data.image}` }}
        stretch height={25}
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
                data.price
                :
                data.offer
                  ? data.price - parseInt(data.offer * data.price) / 100
                  : data.price
                } ${I18n.t('EG')}`}
            </Text>
          </View>
          {data.offer && !data.buyOneGetOne ? (
            // <View stretch flex mh={3}>
            <Text
              size={6}
              bold mh={3}
              style={{ textDecorationLine: 'line-through' }}
              numberOfLines={1}
              color={'grey'}>
              {`${data.price} ${I18n.t('EG')}`}
            </Text>
            // </View>
          ) : null}
        </View>
        <View stretch row >
          {props.cart || props.orderDetails ? null : (
            <Icon
              name={isFav ? 'heart' : 'heart-o'}
              type={'FontAwesome'}
              m={3}
              size={9}
              color={isFav ? colors.primary : colors.secondary}
              onPress={() => {
                SoundEffect.pse('favorite');
                if (!token) {
                  setVisibleModalLogin(true);
                } else {
                  // fav, cart,cat, orderDetails,related, search
                  // favList , catList,serList
                  if (isFav) {
                    if (props.fav) {
                      setVisibleModalDelete(true);
                      return;
                    }
                    setFav(false);
                    Favourite(
                      data.id,
                      () => {
                        if (props.search) {
                          props.refreshList(['favList', 'catList']);
                        } else if (props.related) {
                          props.refreshList(['favList', 'catList', 'serList']);
                        } else {
                          props.refreshList(['favList']);
                        }
                      },
                      false,
                      () => {
                        setFav(true);
                      },
                    );
                  } else {
                    setFav(true);
                    Favourite(
                      data.id,
                      () => {
                        if (props.search) {
                          props.refreshList(['favList', 'catList']);
                        } else if (props.related) {
                          props.refreshList(['favList', 'catList', 'serList']);
                        } else {
                          props.refreshList(['favList']);
                        }
                      },
                      true,
                      () => {
                        setFav(false);
                      },
                    );
                  }
                }
              }}
            />
          )}
          <Icon
            p={2}
            pv={4}
            name="handbag"
            type="SimpleLineIcons"
            color="secondary"
            size={10}
            onPress={() => {
              setVisibleModalSelect(true)
            }}
          />
        </View>
      </View>
      <ModalLogin
        visible={visibleModalLogin}
        changeState={() => {
          setVisibleModalLogin(false);
        }}
      />
      <ModalSelectSizeColor
        visible={visibleModalSelect}
        changeState={() => {
          setVisibleModalSelect(false);
        }}
        hasSizes={data.tradeMark.category?.hasSizes}
        onDone={() => {
          setVisibleModalSelect(false);
          Navigation.push({
            name: 'ProductDetails',
            passProps: {
              id: data.id,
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
          });
        }}
      />
      <ModalDelete
        visible={visibleModalDelete}
        changeState={() => {
          setVisibleModalDelete(false);
        }}
        title={I18n.t('Are you want to remove this product from favorite')}
        onDone={() => {
          setLoadingFav(true);
          Favourite(
            data.id,
            () => {
              setLoadingFav(false);
              setVisibleModalDelete(false);
              props.removeItemFromList(props.removeID);
            },
            false,
            () => { },
          );
        }}
        loading={loadingFav}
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
