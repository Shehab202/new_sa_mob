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
  let { cartProducts, cartPrice, rtl, modifyCart, token } = props;
  const data = props.data.product;
  const [isFav, setFav] = useState(false);
  const [count, setCount] = useState(0);
  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  const notInStock = data.quantity === 0 ? true : false;
  const [visibleModalDelete, setVisibleModalDelete] = useState(false);
  const [loadingFav, setLoadingFav] = useState(false);
  const [visibleModalSelect, setVisibleModalSelect] = useState(false);
  const [selectedColor, setSelectedColor] = useState(props.data.color);
  const [selectedSize, setSelectedSize] = useState(props.data.size);

  useEffect(() => {
    if (data.favorite || props.fav) {
      setFav(true);
    } else {
      setFav(false);
    }
    let _prods = cartProducts.slice();
    let index = _prods.findIndex(x => selectedSize ? (x.product.id === data.id && x.size._id === props.data.size._id && x.color_id === props.data.color_ids)
      : x.product.id === data.id && x.color_id === props.data.color_id);
    if (index !== -1) {
      setCount(cartProducts[index].quantity);
      // setSelectedColor(props.data.color)
      // setSelectedSize(props.data.size)
    } else {
      setCount(0);
    }
  }, [data, cartProducts, props.fav]);

  let CartPlus = () => {
    if (count === data.quantity || props.data.size.quantity === count) {
      console.log("6666666666666666", selectedSize)
      showInfo(
        selectedSize ?
          `${I18n.t('Available quantity now')} ${props.data.size.quantity} ${I18n.t('from this product',)} ${I18n.t('from this size',)}`
          :
          `${I18n.t('Available quantity now')}..... ${props.data.size.quantity} ${I18n.t('from this product',)}`,
      );
      return;
    }
    let _prods = cartProducts.slice();
    let price =
      data.buyOneGetOne ?
        data.price
        : data.offer
          ? data.price - parseInt(data.offer * data.price) / 100
          : data.price;

    if (count !== 0) {
      let ind = _prods.findIndex(x => selectedSize ? (x.product.id === data.id && x.size._id === props.data.size._id && x.color_id === props.data.color_ids)
        : x.product.id === data.id && x.color_id === props.data.color_id);
      _prods[ind].quantity = count + 1;
      setCount(count + 1);
      modifyCart(_prods, cartPrice + price);
    } else {
      console.log("************************************ not push")
      _prods.push({ product: data, quantity: 1 });
      setCount(1);
      modifyCart(_prods, cartPrice + price);
    }
  };

  const CartMinus = () => {
    if (count === 0) {
      return;
    }
    let _prods = cartProducts.slice();
    let price =
      data.buyOneGetOne ?
        data.price
        : data.offer
          ? data.price - parseInt(data.offer * data.price) / 100
          : data.price;
    let ind = _prods.findIndex(x => selectedSize ? (x.product.id === data.id && x.size._id === props.data.size._id && x.color_id === props.data.color_ids)
      : x.product.id === data.id && x.color_id === props.data.color_id);
    if (count !== 1) {
      _prods[ind].quantity = count - 1;
      setCount(count - 1);
      modifyCart(_prods, cartPrice - price);
    } else {
      _prods.splice(ind, 1);
      setCount(0);
      modifyCart(_prods, cartPrice - price);
    }
  };

  const deleteItemFromCart = () => {
    let _prods = cartProducts.slice();
    let price =
      data.buyOneGetOne ?
        data.price
        : data.offer
          ? data.price - parseInt(data.offer * data.price) / 100
          : data.price;
    let ind = _prods.findIndex(x => selectedSize ? (x.product.id === data.id && x.size._id === props.data.size._id && x.color_id === props.data.color_ids)
      : x.product.id === data.id && x.color_id === props.data.color_id);
    _prods.splice(ind, 1);
    setCount(0);
    
    let freeProduct = _prods.filter(x => x.free === true);
    let notFreeProduct = _prods.filter(x => x.free === false);
    console.log("freeProduct 0 ", freeProduct)
    if (data.buyOneGetOne && !props.data.free) {
      console.log(" delete free ")
      let indexFreeProduct = _prods.findIndex(x => x.product.id === freeProduct[freeProduct.length - 1].product.id
        && x.color_id === freeProduct[freeProduct.length - 1].color_id);
      console.log("indexFreeProduct ", indexFreeProduct)
      _prods.splice(indexFreeProduct, 1);
    }
    else if (data.buyOneGetOne && props.data.free) {
      console.log(" delete not free ")
      let indexNotFreeProduct = _prods.findIndex(x => x.product.id === notFreeProduct[notFreeProduct.length - 1].product.id
        && x.color_id === notFreeProduct[notFreeProduct.length - 1].color_id);
      console.log("indexNotFreeProduct ", indexNotFreeProduct)
      _prods.splice(indexNotFreeProduct, 1);
    }
    else {
      console.log("else ",)
    }
    console.log("bbbbbbbbbbbbbbbbbbbbb")

    modifyCart(_prods, cartPrice - price);
  };

  return (
    <View
      width={48}
      // height={48}
      flex={0.5} stretch
      key={data.id + props.index}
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
              color: selectedColor?.color,
              size: selectedSize?.size,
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
      {/* {console.log("object ", props.data.free)} */}
      {data.buyOneGetOne && props.data.free ? (
        <View
          center
          style={{
            position: 'absolute', top: 0, right: rtl ? 0 : undefined,
            left: rtl ? undefined : 0, zIndex: 1000
          }}
        >
          <Text size={5} pb={1} mv={2} ph={2} color={'white'} backgroundColor={notInStock ? 'grey' : '#EFA510'} bold>
            {`FREE`}
          </Text>
        </View>
      ) : null}
      {data.buyOneGetOne && !props.data.free ? (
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
            position: 'absolute', top: 0,
            right: rtl ? 0 : undefined,
            left: rtl ? undefined : 0, zIndex: 1000
          }}
        >
          <Text size={6} mv={3} mh={4} color={'white'} bold>
            {`${data.offer}%`}
          </Text>
        </View>
      ) : null}
      <View
        center p={3}
        // backgroundColor={notInStock ? 'grey' : 'thirdly'}
        style={{
          position: 'absolute', top: 0,
          left: rtl ? 0 : undefined,
          right: rtl ? undefined : 0,
          zIndex: 10000
        }}
      >
        <Icon
          name="closecircle"
          type="AntDesign"
          color={colors.grey}
          size={11}
          onPress={() => { deleteItemFromCart() }}
        />
      </View>
      <Image
        mv={2}
        source={{ uri: `${API_ENDPOINT}${selectedColor.images[0]}` }}
        stretch height={22}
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
        <View flex stretch row spaceBetween >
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
          {count < 1 &&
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
          }
        </View>

        <View flex stretch row mh={3} >
          <Text size={8} >{`${I18n.t('color')} : `}</Text>
          <View circleRadius={6} elevation={5} backgroundColor={'#' + selectedColor.color.value} />

        </View>
        {data.tradeMark?.category?.hasSizes && selectedSize &&
          <View flex stretch row mh={3}>
            <Text size={8}>{`${I18n.t('size')} : `}</Text>
            <Text size={8}>{selectedSize.size.name}</Text>
          </View>
        }
        {props.orderDetails ? null : count > 0 ? (
          <View stretch row backgroundColor={(data.buyOneGetOne) ? 'grey' : 'secondary'}>
            <View flex center>
              <Icon
                type={'Entypo'}
                name={'circle-with-plus'}
                size={12}
                mv={2}
                color={'white'}
                onPress={(data.buyOneGetOne) ? null :
                  () => {
                    SoundEffect.pse('click');
                    CartPlus();
                  }}
              />
            </View>
            <View flex center>
              <Text size={8} numberOfLines={1} bold color={'white'}>
                {count}
              </Text>
            </View>
            <View flex center>
              <Icon
                type={'Entypo'}
                name={'circle-with-minus'}
                size={12}
                mv={2}
                color={'white'}
                onPress={(data.buyOneGetOne) ? undefined : () => {
                  SoundEffect.pse('click');
                  if (count !== 0) {
                    CartMinus();
                  }
                }}
              />
            </View>
          </View>
        ) : null
        }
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
        hasSizes={data.tradeMark?.category?.hasSizes}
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
