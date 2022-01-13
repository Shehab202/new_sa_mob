/* eslint-disable react-native/no-inline-styles */
import React, { useCallback, useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import {
  View,
  Wrapper,
  Text,
  ScrollView,
  Navigation,
  Button,
  Icon,
  Input,
  Form,
  showError,
  showSuccess,
  Image,
  showInfo,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { getSlider } from '../../actions/slider';
import ModalLogin from '../../components/Modal/ModalLogin';
import Header from '../../components/Header';
import { API_ENDPOINT } from '../../configs';
import ProductItemGrid from '../../components/ProductItemGridCart';
import { validationSchema } from './validation';
import Indicator from '../../ui/Indicator';
import ModalReject from '../../components/Modal/ModalReject';
import axios from 'axios';
import colors from '../../ui/defaults/colors';
import ModalLoginAs from '../../components/Modal/ModalLoginAs';
import ModalAddress from '../../components/Modal/ModalAddress';
import { Linking } from 'react-native';
import GetOneFree from '../../components/Modal/GetOneFree';
import { modifyCart } from '../../actions/cart';

//{ discount: 20, promoCodeType: 'RATIO' }

function CartProducts(props) {
  const [products, setProducts] = useState([]);
  const { rtl, cartProducts, cartPrice, cartCount, token, company } = props;
  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  const [discount, setDiscount] = useState('');
  const [loading, setLoading] = useState(false);
  const [ModalRejectVisible, setModalRejectVisible] = useState(false);
  const [visibleModalAddAddress, setVisibleModalAddAddress] = useState(false);
  const [address, setAddress] = useState(null);
  const [visibleModalGetOneFree, setVisibleModalGetOneFree] = useState(false);
  const [priceCalculated, setPriceCalculated] = useState();
  useEffect(() => {
    let _prods = cartProducts.slice();
    _prods.sort((a, b) => { return b.product.price - a.product.price });
    let buyOneGetOneArr = _prods.filter(x => x.buyOneGetOne === true);
    const sum = buyOneGetOneArr.reduce((a, b) => a + b.quantity, 0);
    let price = 0;
    let remindeFreeProducts = 0;
    let freeProducts = (sum != 0) ? sum / 2 : 0;
    console.log("*** freeProducts ", freeProducts,)
    for (let index = 0; index < _prods.length; index++) {
      _prods[index].free = false;
      if (_prods[index].product.buyOneGetOne && _prods[index].quantity >= freeProducts) {
        console.log("cartProducts[index].price free", _prods[index].price, _prods[index].quantity)
        if ((freeProducts * _prods[index].price) === 0) {
          console.log("00000000000000", _prods[index].product.name)
          _prods[index].free = true;
          console.log("1111111111111", _prods[index].price)
        }
        products.push(_prods[index]);
        price = price + (_prods[index].quantity * freeProducts * _prods[index].price);
        console.log("price free ", index, price)
        freeProducts = 0;
      }
      else if (_prods[index].product.buyOneGetOne && _prods[index].quantity < freeProducts) {
        remindeFreeProducts = freeProducts - _prods[index].quantity;
        console.log("remindeFreeProducts", remindeFreeProducts)
        price = price + (_prods[index].quantity * _prods[index].price);
        console.log("price ", index, price)

        freeProducts = remindeFreeProducts;
        console.log("44freeProducts", freeProducts)
        // products.push(_prods[index]);
      }
      else if (_prods[index].product.buyOneGetOne && remindeFreeProducts > 0) {
        if (_prods[index].quantity >= remindeFreeProducts) {
          price = price + (remindeFreeProducts * _prods[index].price);
          console.log("price ", index, price)

          remindeFreeProducts = 0;
        } else {
          remindeFreeProducts = remindeFreeProducts - _prods[index].quantity;
          price = price + (_prods[index].quantity * _prods[index].price)
          console.log("price ", index, price)

        }
      }
      else if (_prods[index].offer && _prods[index].offer > 0) {
        price = price + ((_prods[index].price - (+(_prods[index].price * (_prods[index].offer / 100.0)).toFixed(3))) * _prods[index].quantity);
        console.log("price ", index, price)
      }
      else {
        price = price + (_prods[index].price * _prods[index].quantity)
        console.log("price ", index, price)
      }
    }
    console.log("price, products: list", price,)
    setPriceCalculated(price)
    // modifyCart(cartProducts, price);
  }, [cartProducts]);

  useEffect(() => {
    checkFreeProducts();
  }, [cartProducts])

  const checkFreeProducts = useCallback(() => {
    //Navigation.currentScreen === 'CartProducts' &&
    if (!visibleModalGetOneFree) {
      let _prods = cartProducts.slice();
      let buyOneGetOneArr = _prods.filter(x => x.buyOneGetOne === true);
      const sum = buyOneGetOneArr.reduce((a, b) => a + b.quantity, 0);
      console.log("sum in check", sum)
      if (sum % 2 === 0) {
        console.log("oooooooooooooooooooo free")
      }
      else {

        // if (visibleModalGetOneFree) { }
        // else
        console.log("xxxxxxxxxxxxxxxxx ++++++++++++++++++++++++++")
        setVisibleModalGetOneFree(true);
      }
      return sum;
    }
  }, [visibleModalGetOneFree, cartProducts])
  let onSubmit = (values) => {
    if (!values.code) {
      showInfo(`${I18n.t('discountCode')} ${I18n.t('required')}`);
      return;
    }
    if (!token) {
      if (address) {
      } else {
        setVisibleModalLogin(true);
        return;
      }
    }
    setLoading(true);
    axios
      .post(`${API_ENDPOINT}/promocode/confirmPromoCode`, values, {
        headers: {
          Authorization: `Bearer ${props.visitorToken}`,
        },
      })
      .then((res) => {
        setLoading(false);
        setDiscount(res.data);
        showSuccess(I18n.t('Done add discount code successfully'));
      })
      .catch((error) => {
        setLoading(false);
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  let renderForm = ({ injectFormProps, handleSubmit, errors }) => (
    <View stretch mv={10} row>
      <Input
        flex
        // height={5}
        {...injectFormProps('code')}
        bold
        noMargin
        padding={0}
        size={6}
        backgroundColor={'white'}
        placeholderColor="grey"
        stretch
        placeholder={I18n.t('discountCode')}
      />
      <View
        stretch
        style={{ justifyContent: 'center' }}
        touchableOpacity
        backgroundColor={'#C1272D'}
        onPress={handleSubmit}>
        {loading ? (
          <View mh={8}>
            <Indicator color="white" />
          </View>
        ) : (
          <Icon
            type={'AntDesign'}
            mh={8}
            name={'check'}
            size={12}
            color={'white'}
          />
        )}
      </View>
    </View>
  );
  return (
    <Wrapper>
      {cartProducts.length !== 0 ? (
        <View flex stretch centerX backgroundColor="bg">
          <Header backgroundColor="white" title={I18n.t('shopping basket')} />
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
              <Icon
                name="whatsapp"
                type="FontAwesome"
                size={14}
                color="white"
              />
            </View>
          </View>
          <ScrollView stretch flex centerX>
            <FlatList
              data={cartProducts}
              style={{
                flex: 1,
                width: '100%',
                marginTop: 5,
                transform: [{ scaleX: rtl ? -1 : 1 }],
              }}
              renderItem={({ item, index }) => (
                <ProductItemGrid
                  key={item.product.id}
                  data={item}
                  index={index}
                  cart={true}
                  removeID={item.product.id}
                />
              )}
              keyExtractor={(item) => item.id}
              numColumns={2}
              columnWrapperStyle={{ justifyContent: 'space-between' }}
            />

            <View width={70} bw={0.5} bc={'grey'} mv={5} />
            <Form
              schema={{
                code: '',
              }}
              onSubmit={onSubmit}
              render={renderForm}
              validationSchema={validationSchema}
            />

            <View stretch mt={5} backgroundColor={'white'} pb={3}>
              <View stretch center backgroundColor={'#D8D8D8'}>
                <Text size={8} mv={3} numberOfLines={1} color={'secondary'}>
                  {I18n.t('Procurement statement')}
                </Text>
              </View>
              <Text
                size={8}
                mh={4}
                numberOfLines={1}
                color={'secondary'}>{`${I18n.t('productCount')}: ${cartCount} ${cartCount < 2 ? I18n.t('item') : I18n.t('items')
                  }`}</Text>
              <Text
                size={8}
                mh={4}
                numberOfLines={1}
                color={'secondary'}>{`${I18n.t('The amount')} : ${parseFloat(
                  priceCalculated,
                ).toFixed(2)} ${I18n.t('EG')}`}</Text>
            </View>
            {discount ? (
              <View stretch mt={3} backgroundColor={'white'} pb={3}>
                <Text size={8} mh={4} numberOfLines={1}>{`${I18n.t(
                  'discount',
                )} : ${discount.discount} ${discount.promoCodeType === 'RATIO' ? '%' : I18n.t('EG')
                  }`}</Text>
                <Text size={8} mh={4} numberOfLines={1}>{`${I18n.t(
                  'discount value',
                )} : ${(parseFloat(priceCalculated).toFixed(2) * discount.discount) / 100
                  } ${I18n.t('EG')}`}</Text>
              </View>
            ) : null}
            <View
              stretch
              // mh={10}
              mb={10}
              mt={3}
              backgroundColor={'white'}
              pb={3}>
              <Text size={8} mh={4} numberOfLines={1}>
                {`${I18n.t('additional tax ratio')} : ${company.taxes} %`}
              </Text>
              <Text size={8} mh={4} numberOfLines={1}>
                {`${I18n.t('additional tax')} : ${parseFloat(
                  ((priceCalculated -
                    (priceCalculated * (discount ? discount.discount : 0)) / 100) *
                    company.taxes) /
                  100,
                ).toFixed(2)} ${I18n.t('EG')}`}
              </Text>
              <Text size={8} mh={4} numberOfLines={1}>
                {`${I18n.t(
                  'transportPrice',
                )} : ${company.transportPrice.toFixed(2)} ${I18n.t('EG')}`}
              </Text>
              <Text
                size={8}
                mh={4}
                numberOfLines={1}
                color={'thirdly'}>{`${I18n.t('total')} : ${discount
                  ? discount.promoCodeType === 'RATIO'
                    ? parseFloat(
                      priceCalculated -
                      (discount.discount * priceCalculated) / 100 +
                      company.transportPrice
                      + ((priceCalculated - (discount.discount * priceCalculated) / 100) * company.taxes) / 100,
                    ).toFixed(2)
                    : parseFloat(
                      priceCalculated -
                      (discount.discount * priceCalculated) / 100 +
                      company.transportPrice
                      + priceCalculated -
                      discount.discount +
                      (company.taxes * (priceCalculated - discount.discount)) / 100,
                    ).toFixed(2)
                  : parseFloat(
                    priceCalculated + company.transportPrice
                    + (priceCalculated * company.taxes) / 100,
                  ).toFixed(2)
                  } ${I18n.t('EG')}`}</Text>
            </View>
            <Button
              stretch
              mb={10}
              // mh={10}
              backgroundColor={'secondary'}
              title={I18n.t('Payment now')}
              color={'white'}
              onPress={() => {
                const sum = checkFreeProducts();
                console.log("ddddddd sum ", sum)
                if (sum % 2 === 0)
                  token
                    ? company.minimumOrder > priceCalculated
                      ? setModalRejectVisible(true)
                      : Navigation.push({
                        name: 'Payment',
                        passProps: { discount: discount },
                      })
                    : setVisibleModalLogin(true);
              }}
            />
          </ScrollView>
        </View>
      ) : (
        <View centerX flex stretch backgroundColor={'bg'}>
          <Header title={I18n.t('shopping basket')} backgroundColor="white" />
          <View center flex stretch>
            <View center>
              {/* <Image
                  source={require('../../assets/images/noCart.png')}
                  height={15}
                  width={30}
                /> */}
              {/* <Icon
                type={'FontAwesome5'}
                name={'box'}
                color={'primary'}
                size={60}
              />
              <Icon
                type={'Ionicons'}
                name={'md-close-circle'}
                color={'white'}
                size={25}
                style={{position: 'absolute', bottom: 0}}
                mb={4}
              /> */}
            </View>
            <Text color={colors.text} bold mv={5}>
              {I18n.t('cart is empty')}
            </Text>
          </View>
        </View>
      )}

      <ModalLoginAs
        visible={visibleModalLogin}
        changeState={() => {
          setVisibleModalLogin(false);
        }}
        onSelectVisitor={() => {
          setTimeout(() => {
            setVisibleModalAddAddress(true);
          }, 500);
        }}
      />
      <ModalAddress
        visible={visibleModalAddAddress}
        changeState={() => {
          setVisibleModalAddAddress(false);
        }}
        onDone={(data) => {
          setAddress(data);
          Navigation.push({
            name: 'Payment',
            passProps: { discount: discount, address: data, visitor: true },
          });
        }}
      />
      <ModalReject
        visible={ModalRejectVisible}
        message={`${I18n.t('minimumCharge')} ${company.minimumOrder} ${I18n.t(
          'EG',
        )}`}
        title={I18n.t('You cannot pay')}
        changeState={(val) => {
          setModalRejectVisible(val);
        }}
      />
      <GetOneFree
        visible={visibleModalGetOneFree}
        changeState={() => {
          setVisibleModalGetOneFree(false);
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
    </Wrapper>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.auth.user,
    company: state.company.company,
    token: state.auth.token,
    rtl: state.lang.rtl,
    cartPrice: state.cart.price,
    cartProducts: state.cart.products,
    cartCount: state.cart.productsCount,
    visitorToken: state.auth.visitorToken,
  };
};

export default connect(mapStateToProps, { getSlider })(CartProducts);
