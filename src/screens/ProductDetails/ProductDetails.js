/* eslint-disable radix */
/* eslint-disable no-shadow */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Wrapper,
  Text,
  Swiper,
  responsiveHeight,
  responsiveWidth,
  ScrollView,
  List,
  Icon,
  StarRating,
  showInfo,
  Navigation,
  Button,
  SoundEffect,
} from '../../ui';
import { connect, useSelector } from 'react-redux';
import I18n from 'react-native-i18n';
import ModalLogin from '../../components/Modal/ModalLogin';
import Header from '../../components/Header';
import { API_ENDPOINT } from '../../configs';
import ProductItemGrid from '../../components/ProductItemGrid';
import axios from 'axios';
import Indicator from '../../ui/Indicator';
import { modifyCart } from '../../actions/cart';
import { Favourite } from '../../components/Favourite';
import ModalRate from './ModalRate';
import Share from 'react-native-share';
import RNFetchBlob from 'react-native-fetch-blob';
import colors from '../../ui/defaults/colors';
import { Linking } from 'react-native';
import { isInCart } from '../../actions/cart';
import RNSwiper from 'react-native-swiper'
import ColorRow from './ColorRow';
import SizeRow from './SizeRow';
import { FlatList } from 'react-native';
import GetOneFree from '../../components/Modal/GetOneFree';


function productDetails(props) {
  let { cartProducts, cartPrice, modifyCart, token, company, color = null, size } = props;
  const [isFav, setFav] = useState(props.isFav);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [data, setData] = useState({});
  const [loadingShare, setLoadingShare] = useState(false);
  const [notInStock, setNotInStock] = useState(false);
  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  const [visibleModalRate, setVisibleModalRate] = useState(false);
  const [visibleModalGetOneFree, setVisibleModalGetOneFree] = useState(false);

  const [shareOptions, setShareOptions] = useState({
    title: '',
    message: '',
    url: '',
    subject: 'Share Link',
  });
  const colorRef = useRef();
  const [colorIndex, setColorIndex] = useState(0);

  const [selectedColor, setSelectedColor] = useState();
  const [sizes, setSizes] = useState();

  const sizeRef = useRef();
  const [sizeIndex, setSizeIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const rtl = useSelector(state => state.lang.rtl);
  const [press, setPress] = useState('');
  const [sliderData, setSliderData] = useState(selectedColor ? selectedColor.images : [data.image]);
  const [refreshSlider, setRefreshSlider] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (data.favorite) {
      setFav(true);
    } else {
      setFav(false);
    }

    let _prods = cartProducts.slice();
    let productCountInCart = _prods.filter(x => selectedSize ?
      (x.product.id === data.id && x.color._id === selectedColor._id && x.size._id === selectedSize._id)
      : (x.product.id === data.id && x.color._id === selectedColor._id));
    const sum = productCountInCart.reduce((a, b) => a + b.quantity, 0);
    let index = _prods.findIndex(x => selectedSize ?
      (x.product.id === data.id && x.color._id === selectedColor._id && x.size._id === selectedSize._id)
      : (x.product.id === data.id && x.color._id === selectedColor._id));
    if (index !== -1) {

      setCount(sum);
    } else {
      setCount(0);
    }
  }, [data, cartProducts, selectedColor, selectedSize]);


  let fetchData = () => {
    setLoading(true);
    setError(false);
    setData({});
    axios
      .get(`${API_ENDPOINT}/product/${props.id}`, {
        params: {
          userId: props.user.id,
        },
      })
      .then(res => {
        if (color) {
          console.log('+++++++ res', color)
          const colors = res.data[0] ? res.data[0].colors : res.data.colors
          // console.log("color ", color)
          const selected = colors.filter((item, index) => item.color.id === color.id);
          // console.log("selected color ", selected[0])
          // console.log(" selected sizes ", selected[0].sizes)
          setSelectedColor(selected[0])
          setSizes(selected[0].sizes)
          // console.log("size ",size)
          setSelectedSize(size ? selected[0].sizes.filter((item, index) => item.size.id === size.id)[0] : null)
        }
        else {
          setSelectedColor(res.data[0] ? res.data[0].colors[0] : res.data.colors[0])
          setSizes(res.data[0] ? res.data[0].colors[0].sizes : res.data.colors[0].sizes)
          setSelectedSize(res.data[0] ?
            (res.data[0].colors[0].sizes.length > 0 ? res.data[0].colors[0].sizes[0] : null)
            : (res.data.colors[0].sizes.length > 0 ? res.data.colors[0].sizes[0] : null))

        }
        setShareOptions({
          title: '',
          message:
            rtl ?
              `انا انصحك بشراء هذا المنتج ${res.data[0] ? res.data[0].name : res.data.name
              } من خلال تطبيق الاسكافى` +
              '\n' +
              `https://www.aliscafi.net/Aliscafi/Product/${props.id}`
              :
              `I advise you to buy this product ${res.data[0] ? res.data[0].name : res.data.name
              } from Aliscafi Application` +
              '\n' +
              `https://www.aliscafi.net/Aliscafi/Product/${props.id}`,
          url: '',
          subject: 'Share Link',
        });
        setData(res.data[0] ? res.data[0] : res.data);
        setLoading(false);
        setError(false);
        setNotInStock(
          res.data[0]
            ? res.data[0].quantity === 0
              ? true
              : false
            : res.data.quantity === 0
              ? true
              : false,
        );
      })
      .catch(error => {
        console.log(error);
        console.log(error.response);
        setError(true);
        setLoading(false);
        setData({});
      });
  };

  let share = async () => {
    setLoadingShare(true);
    let filePath = null;
    const configOptions = { fileCache: true };
    RNFetchBlob.config(configOptions)
      .fetch('GET', `${API_ENDPOINT}${data.image}`)
      .then(resp => {
        setLoadingShare(false);
        filePath = resp.path();
        RNFetchBlob.fs
          .readFile(filePath, 'base64')
          .then(async newData => {
            let base64Data = `data:image/png;base64,` + newData;
            await Share.open({
              ...shareOptions,
              url: base64Data,
            }).catch(error => {
              // user didn't share
            });
          })
          .catch(error => {
            setLoadingShare(false);
          });
      })
      .catch(error => {
        setLoadingShare(false);
      });
  };

  useEffect(() => {
    setRefreshSlider(false);
    setTimeout(() => {
      setSliderData(selectedColor ? selectedColor.images : []);
      setRefreshSlider(true)
    }, 100);
  }, [selectedColor])
  return (
    <Wrapper loading={loading}>
      <View flex stretch centerX backgroundColor="bg">
        <Header showCart backgroundColor="white" />
        <View
          style={{
            position: 'absolute',
            bottom: 10,
            right: props.rtl ? undefined : 20,
            left: props.rtl ? 20 : undefined,
            zIndex: 201,
          }}>
          <View
            circleRadius={18}
            center
            backgroundColor="#6ED27C"
            elevation={4}
            onPress={() => {
              Linking.openURL(
                'whatsapp://send?phone=' + company.whatsappNumber,
              );
            }}>
            <Icon name="whatsapp" type="FontAwesome" size={14} color="white" />
          </View>
        </View>
        {loading || error ? (
          <View flex stretch center>
            {loading ? (
              <Indicator size={10} />
            ) : (
              <View stretch center>
                <Text color="red">{I18n.t('ui-error-happened')}</Text>
                <Button
                  backgroundColor="secondary"
                  width={80}
                  mt={5}
                  title={I18n.t('ui-retry')}
                  onPress={() => {
                    fetchData();
                  }}
                />
              </View>
            )}
          </View>
        ) : (
          <ScrollView flex stretch>
            <View flex stretch centerX>
              <View stretch center>
                <View
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                  }}
                  width={100}>
                  <View flex={0.4} backgroundColor="white" stretch />
                  <View flex={0.5} backgroundColor="transparent" stretch />
                </View>

                <View
                  height={33}
                  stretch
                  mh={3} mt={2}
                  elevation={5}
                  style={{ paddingHorizontal: 1 }}
                  center>
                  {refreshSlider && sliderData &&
                    <Swiper
                      data={
                        // selectedColor ?
                        sliderData
                        // :
                        // data.slider
                        //   ? data.slider.length === 0
                        //     ? [data.image]
                        //     : data.slider
                        //   : [data.image]
                      }
                      height={responsiveHeight(25)}
                      width={responsiveWidth(98)}
                      // imageHeight={25}
                      // imageWidth={80}
                      backgroundColor={'white'}
                      resizeMode="contain"
                    />
                  }
                  <View
                    m={5}
                    style={{
                      position: 'absolute', zIndex: 1, top: 0, right: rtl ? 0 : undefined,
                      left: rtl ? undefined : 0,
                    }}>
                    <Icon
                      name={isFav ? 'heart' : 'heart-o'}
                      type={'FontAwesome'}
                      mv={2}
                      size={12}
                      color={'thirdly'}
                      onPress={() => {
                        SoundEffect.pse('favorite');
                        if (!token) {
                          setVisibleModalLogin(true);
                        } else {
                          // fav, cart,cat, orderDetails,related, search
                          // favList , catList,serList
                          if (isFav) {
                            setFav(false);
                            Favourite(
                              data.id,
                              () => {
                                props.onFav ? props.onFav(false) : null;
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
                                props.onFav ? props.onFav(true) : null;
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
                    {loadingShare ? (
                      <View stretch center>
                        <Indicator size={8} color="#39B54A" />
                      </View>
                    ) : (
                      <Icon
                        name={'share'}
                        type={'Entypo'}
                        mv={2}
                        size={12}
                        color={'#39B54A'}
                        onPress={() => {
                          share();
                        }}
                      />
                    )}
                  </View>

                  {data.buyOneGetOne ? (
                    <View
                      center
                      style={{
                        position: 'absolute', top: 0, left: rtl ? 0 : undefined,
                        right: rtl ? undefined : 0, zIndex: 1000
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
                      backgroundColor={'thirdly'}
                      style={{
                        position: 'absolute',
                        zIndex: 1,
                        top: 0,
                        left: 0,
                      }}>
                      <Text size={6} mv={3} mh={4} color={'white'} bold>
                        {`${data.offer}%`}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>
              {notInStock ? (
                <View stretch mv={10} center backgroundColor={'thirdly'}>
                  <Text size={8} color={'white'} mv={4} bold>{`${I18n.t(
                    'notInStock',
                  )}`}</Text>
                </View>
              ) : null}
              <View stretch row spaceBetween mh={3} mt={5}>
                <View stretch flex>
                  <Text size={9} color={notInStock ? 'grey' : 'black'} bold>
                    {data.name}
                  </Text>
                </View>
                <Text size={8} color={notInStock ? 'grey' : 'thirdly'} bold>
                  {`${data.buyOneGetOne ?
                    data.price
                    : data.offer
                      ? data.price - parseInt(data.offer * data.price) / 100
                      : data.price
                    } ${I18n.t('EG')}`}
                </Text>
              </View>
              <View stretch row mh={3} mv={5}>
                <View
                  flex
                  style={{ alignItems: props.rtl ? 'flex-end' : 'flex-start' }}>
                  <View row>
                    <View>
                      <Text size={7} color={notInStock ? 'grey' : 'gray'}>
                        {`${data.unit}`}
                      </Text>
                    </View>
                    <View ph={8}>
                      <Text size={7} color={notInStock ? 'grey' : 'gray'}>
                        {`${data.tradeMark.name}`}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={{ alignItems: 'flex-start' }}>
                  {data.offer && !data.buyOneGetOne ? (
                    <Text
                      size={8}
                      color={notInStock ? 'grey' : 'gray'}
                      style={{ textDecorationLine: 'line-through' }}
                      bold>
                      {`${data.price} ${I18n.t('EG')}`}
                    </Text>
                  ) : null}
                </View>
              </View>

              <View flex stretch mh={3}>

                <Text bold size={8}>{I18n.t('color')}</Text>
                <View flex stretch row >
                  <Icon
                    type={'MaterialIcons'}
                    name={'keyboard-arrow-left'}
                    flip
                    size={14}
                    onPress={notInStock ? undefined : () => {
                      // if (press === 'right') {
                      //   setPress('left')
                      //   setColorIndex(colorIndex + 1)
                      // }
                      if ((data.colors.length - 1) > colorIndex && colorIndex >= 0) {
                        colorRef.current.scrollToIndex({ index: colorIndex + 1, animated: true })
                        setSelectedColor(data.colors[colorIndex + 1])

                        setSizes(data.colors[colorIndex + 1].sizes)
                        setSelectedSize(data.colors[colorIndex + 1].sizes.length > 0 ?
                          data.colors[colorIndex + 1].sizes[0] : null)
                        if (colorIndex === data.colors.length - 1) { }
                        // setColorIndex(colorIndex - 1)
                        else
                          setColorIndex(colorIndex + 1)
                      }
                    }}
                  />
                  <FlatList
                    backgroundColor="transparent"
                    horizontal
                    inverted={rtl}
                    keyExtractor={item => item.color}
                    getItemLayout={(data, index) => {
                      return (
                        { length: responsiveWidth(15), offset: responsiveWidth(15) * index, index }
                      )
                    }}
                    renderItem={(data, index) => <ColorRow
                      data={data}
                      index={index}
                      selected={selectedColor}
                      notInStock={notInStock}
                      onSeleted={(color, index) => {
                        if (color) {
                          setSelectedColor(color)

                          setSizes(color.sizes)
                          setSelectedSize(color.sizes.length > 0 ? color.sizes[0] : null)
                        }
                      }}
                    />
                    }
                    data={data.colors}
                    ref={colorRef}
                  />
                  <Icon
                    type={'MaterialIcons'}
                    name={'keyboard-arrow-right'}
                    flip
                    size={14}
                    onPress={notInStock ? undefined : () => {
                      // if (press === 'left') {
                      //   setPress('right')
                      //   setColorIndex(colorIndex - 1)
                      // }
                      if ((data.colors.length) >= colorIndex && colorIndex >= 1) {
                        if (colorIndex !== 0)
                          setColorIndex(colorIndex - 1)
                        else {
                          // setColorIndex(colorIndex + 1)
                        }
                        colorRef.current.scrollToIndex({ index: colorIndex - 1, animated: true })
                        setSelectedColor(data.colors[colorIndex - 1])
                        setSizes(data.colors[colorIndex - 1].sizes)
                        setSelectedSize(data.colors[colorIndex - 1].sizes.length > 0 ? data.colors[colorIndex - 1].sizes[0] : null)
                      }
                    }}
                  />
                </View>
              </View>


              {(data.tradeMark?.category?.hasSizes && sizes.length > 0) ?
                <View flex stretch mh={3}>
                  <Text bold size={8}>{I18n.t('size')}</Text>
                  <View flex stretch row >
                    <Icon
                      type={'MaterialIcons'}
                      name={'keyboard-arrow-left'}
                      flip
                      size={14}
                      onPress={notInStock ? undefined : () => {
                        if ((sizes.length - 1) > sizeIndex && sizeIndex >= 0) {
                          sizeRef.current.scrollToIndex({ index: sizeIndex + 1, animated: true })
                          setSelectedSize(sizes[sizeIndex + 1])
                          if (sizeIndex === sizes.length - 1) {
                            // setSizeIndex(sizeIndex - 1)
                            return
                          }
                          else
                            setSizeIndex(sizeIndex + 1)
                        }
                      }}
                    />
                    <FlatList
                      backgroundColor="transparent"
                      horizontal
                      inverted={rtl}
                      keyExtractor={item => item.color}
                      getItemLayout={(data, index) => (
                        { length: responsiveWidth(12), offset: responsiveWidth(12) * index, index }
                      )}
                      renderItem={(data, index) => <SizeRow
                        data={data}
                        index={index}
                        selected={selectedSize}
                        notInStock={notInStock}
                        onSeleted={(size, index) => {
                          if (size)
                            setSelectedSize(size)
                        }}
                      />
                      }
                      data={sizes}
                      ref={sizeRef}
                    />
                    <Icon
                      type={'MaterialIcons'}
                      name={'keyboard-arrow-right'}
                      flip
                      size={14}
                      onPress={notInStock ? undefined : () => {
                        if ((sizes.length) > sizeIndex && sizeIndex >= 1) {
                          if (sizeIndex === 0) { }
                          // setSizeIndex(sizeIndex + 1)
                          else {
                            setSizeIndex(sizeIndex - 1)
                          }
                          sizeRef.current.scrollToIndex({ index: sizeIndex - 1, animated: true })
                          setSelectedSize(sizes[sizeIndex - 1])
                        }
                      }}
                    />
                  </View>
                </View>

                : null}

              <View
                stretch
                mh={3}
                mv={10}
                row
                backgroundColor={'white'}
              >
                <View flex stretch row center>
                  {/* <Text color={colors.black} onPress={
                      notInStock && selectedSize.quantity > 0 && selectedSize.quantity >= count
                        ? null
                        : () => {
                          SoundEffect.pse('click');
                          CartPlus();
                        }
                    }>{I18n.t('add to cart')}</Text> */}
                  <View
                    flex={0.4}
                    style={{
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                    }}>
                    <Icon
                      type={'Entypo'}
                      m={5}
                      name={'circle-with-plus'}
                      size={14}
                      color={notInStock ? 'grey' : 'secondary'}
                      onPress={
                        notInStock
                          ? null
                          : () => {
                            SoundEffect.pse('click');
                            if (selectedSize) {
                              if (selectedSize.quantity > count) {
                                setCount(count + 1)
                              }
                              if (selectedSize.quantity === count) {
                                showInfo(
                                  `${I18n.t('Available quantity now')} ${selectedSize.quantity} ${I18n.t(
                                    'from this size',
                                  )}`,
                                );
                              }
                            }
                            else {
                              if (selectedColor.quantity > count) {
                                setCount(count + 1)
                              }
                              if (selectedColor.quantity === count) {
                                showInfo(
                                  `${I18n.t('Available quantity now')} ${selectedColor.quantity} ${I18n.t(
                                    'from this color',
                                  )}`,
                                );
                              }
                            }

                          }
                      }
                    />
                  </View>
                  <View flex={0.2} center>
                    <Text
                      mh={2}
                      mv={5}
                      numberOfLines={1}
                      bold
                      color={'#959595'}>
                      {count}
                    </Text>
                  </View>
                  <View
                    flex={0.4}
                    style={{ justifyContent: 'center', alignItems: 'flex-end' }}>
                    <Icon
                      type={'Entypo'}
                      m={5}
                      name={'circle-with-minus'}
                      size={14}
                      color={notInStock ? 'grey' : 'secondary'}
                      onPress={
                        notInStock
                          ? null
                          : () => {
                            SoundEffect.pse('click');
                            if (count > 0) {
                              // CartMinus();
                              setCount(count - 1)
                            }
                          }
                      }
                    />
                  </View>
                </View>
                <View
                  stretch
                  style={{ justifyContent: 'center' }}
                  touchableOpacity
                  backgroundColor={notInStock ? 'grey' : colors.secondary}
                  onPress={
                    notInStock || count === 0
                      ? null
                      : () => {
                        // Navigation.push('CartProducts');
                        // props.isInCart(true);
                        let _prods = cartProducts.slice();
                        let buyOneGetOneArray = _prods.filter(x => x.buyOneGetOne === true);
                        console.log("buyOneGetOneArray ", buyOneGetOneArray)
                        let price = data.buyOneGetOne ?
                          data.price
                          :
                          data.offer
                            ? data.price - parseInt(data.offer * data.price) / 100
                            : data.price;
                        let index = _prods.findIndex(x => selectedSize ?
                          (x.product.id === data.id && x.color._id === selectedColor._id && x.size._id === selectedSize._id)
                          : (x.product.id === data.id && x.color._id === selectedColor._id));

                        if (index !== -1 && !data.buyOneGetOne) {
                          let oldPrice = _prods[index].quantity * price;
                          let newPrice = cartPrice - oldPrice;
                          _prods[index].quantity = count;
                          modifyCart(_prods, newPrice + (price * count));
                          showInfo(I18n.t('The product has been modified in the cart'))
                        } else {
                          _prods.push({
                            product: data,
                            quantity: data.buyOneGetOne ? 1 : count,
                            color: selectedColor,
                            size: selectedSize,
                            image: selectedColor.images[0],
                            buyOneGetOne: data.buyOneGetOne,
                            price: price,
                            free: false,
                          });
                          modifyCart(_prods, cartPrice + (price * count));
                          showInfo(I18n.t('Added successfully'))
                        }
                        let buyOneGetOneArr = _prods.filter(x => x.buyOneGetOne === true);
                        // console.log("buyOneGetOneArr ", buyOneGetOneArr);
                        const sum = buyOneGetOneArr.reduce((a, b) => a + b.quantity, 0);
                        console.log("sum ", sum);

                        if (sum % 2 === 0) {

                        }
                        // else if (buyOneGetOneArr.length % 2 === 0) {

                        // }
                        else {
                          if (data.buyOneGetOne) {
                            setVisibleModalGetOneFree(true);
                          }
                        }
                      }
                  }>
                  <Icon
                    name="handbag"
                    type="SimpleLineIcons"
                    mh={14}
                    size={12}
                    color={'white'}
                  />
                </View>
              </View>

              <View width={70} bw={0.5} bc={'grey'} mv={5} />

              <View
                stretch
                mh={3}
                mv={5}
                backgroundColor={notInStock ? 'bg' : 'white'}
                pb={3}
              >
                <View stretch center backgroundColor={'#E1E1E1'}>
                  <Text
                    size={8}
                    mv={3}
                    bold
                    numberOfLines={1}
                    color={notInStock ? 'grey' : 'secondary'}>{`${I18n.t(
                      'productDetails',
                    )}`}</Text>
                </View>
                <View m={4} stretch>
                  <Text size={7} bold color={'#959595'}>
                    {data.description}
                  </Text>
                </View>
              </View>

              <View
                stretch
                mh={3}
                mv={10}
                row
                backgroundColor={'white'}
              >
                <View flex center mv={5}>
                  <StarRating
                    disabled={true}
                    emptyStar={'md-star'}
                    fullStar={'md-star'}
                    halfStar={'md-star-half'}
                    iconSet={'Ionicons'}
                    maxStars={5}
                    rate={data.totalRate}
                    size={14}
                    selectedStar={rating => { }}
                    fullStarColor={notInStock ? colors.graytextC : colors.star}
                    halfStarColor={notInStock ? colors.graytextC : colors.star}
                    emptyStarColor={'lightgray'}
                    reversed={false}
                  />
                </View>
                <View
                  stretch
                  style={{ justifyContent: 'center' }}
                  touchableOpacity
                  backgroundColor={notInStock ? colors.graytextC : 'star'}
                  onPress={() => {
                    token
                      ? setVisibleModalRate(true)
                      : setVisibleModalLogin(true);
                  }}>
                  {/* <Text color="white" size={7} mh={7}>
                    {I18n.t('Rate now')}
                  </Text> */}
                  <Icon
                    type={'AntDesign'}
                    mh={14}
                    name={'check'}
                    size={12}
                    color={'white'}
                  />
                </View>
              </View>
              <View width={70} bw={0.5} bc={'grey'} mv={5} />
              <Text
                size={8}
                mb={5}
                bold
                numberOfLines={1}
                color={'black'}>{`${I18n.t('related')}`}</Text>
              <View stretch flex center>
                <List
                  flatlist
                  mb={12}
                  center
                  stretch
                  horizontal
                  backgroundColor="transparent"
                  //   idPathInData={'id'}
                  rowRenderer={(data, index) => (
                    <ProductItemGrid data={data} related={true} />
                  )}
                  apiRequest={{
                    url: `${API_ENDPOINT}/product?similar=${props.id}`,
                    params: {
                      userId: props.user.id,
                      branch: props.country.id,
                      city: props.city.id,
                      region: props.region.id,
                    },
                    responseResolver: response => {
                      return {
                        data: response.data.data,
                        pageCount: response.data.pageCount,
                      };
                    },
                    onError: error => {
                      I18n.t('ui-error-happened');
                    },
                  }}
                  noResultsLabel={I18n.t('No product related')}
                />
              </View>
            </View>
          </ScrollView>
        )}
        <ModalLogin
          visible={visibleModalLogin}
          changeState={() => {
            setVisibleModalLogin(false);
          }}
        />
        <ModalRate
          visible={visibleModalRate}
          changeState={() => {
            setVisibleModalRate(false);
          }}
          productId={props.id}
          onDone={data1 => {
            setData({ ...data, ...data1 });
          }}
        />
        <GetOneFree
          visible={visibleModalGetOneFree}
          changeState={() => {
            console.log("........................")
            // setVisibleModalGetOneFree(true);
          }}
          onDone={() => {
            setVisibleModalGetOneFree(false);
            Navigation.push({
              name: 'TypeShow', passProps: {
                name: I18n.t('Get 1 Free'),
                buyOneGetOne: true,
              }
            })
          }}
        />
      </View>
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    user: state.auth.user,
    token: state.auth.token,
    rtl: state.lang.rtl,
    cartPrice: state.cart.price,
    cartProducts: state.cart.products,
    cartCount: state.cart.productsCount,
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
    company: state.company.company,
  };
};

export default connect(
  mapStateToProps,
  { modifyCart, isInCart },
)(productDetails);
