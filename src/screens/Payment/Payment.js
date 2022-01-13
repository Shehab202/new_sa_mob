/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
  View,
  Wrapper,
  Text,
  ScrollView,
  Navigation,
  Button,
  Icon,
  TextArea,
  showInfo,
  showSuccess,
  showError,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { getSlider } from '../../actions/slider';
import Header from '../../components/Header';
import { API_ENDPOINT } from '../../configs';
import RadioButton from '../../components/RadioButton';
import Row from '../AddressesList/Row';
import ModalReject from '../../components/Modal/ModalReject';
import axios from 'axios';
import { modifyCart } from '../../actions/cart';
import colors from '../../ui/defaults/colors';

function Payment(props) {
  const { rtl, cartProducts, cartPrice, cartCount, company, discount } = props;
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [address, setAddress] = useState(props.address ? props.address : false);
  const [notes, setNotes] = useState('');
  const [ModalRejectVisible, setModalRejectVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [select, setSelect] = useState('CANCEL');
  const [coin, setUseCoin] = useState(false);
  const [products, setProducts] = useState([]);
  const [priceCalculated, setPriceCalculated] = useState();
  useEffect(() => {
    let _prods = cartProducts.slice();
    _prods.sort((a, b) => { return b.product.price - a.product.price });
    let buyOneGetOneArr = _prods.filter(x => x.buyOneGetOne === true);
    const sum = buyOneGetOneArr.reduce((a, b) => a + b.quantity, 0);
    let price = 0;
    let remindeFreeProducts = 0;
    let freeProducts = (sum != 0) ? sum / 2 : 0
    for (let index = 0; index < _prods.length; index++) {
      if (_prods[index].product.buyOneGetOne && _prods[index].quantity >= freeProducts) {
        if ((freeProducts * _prods[index].price) === 0) {
          _prods[index].free = true;
        }
        products.push(_prods[index]);
        price = price + (_prods[index].quantity * freeProducts * _prods[index].price);
        freeProducts = 0;
      }
      else if (_prods[index].product.buyOneGetOne && _prods[index].quantity < freeProducts) {
        remindeFreeProducts = freeProducts - _prods[index].quantity;
        price = price + (_prods[index].quantity * _prods[index].price);
        freeProducts = remindeFreeProducts;
        products.push(_prods[index]);
      }
      else if (_prods[index].product.buyOneGetOne && remindeFreeProducts > 0) {
        if (_prods[index].quantity >= remindeFreeProducts) {
          price = price + (remindeFreeProducts * _prods[index].price);
          remindeFreeProducts = 0;
        } else {
          remindeFreeProducts = remindeFreeProducts - _prods[index].quantity;
          price = price + (_prods[index].quantity * _prods[index].price)
        }
      }
      else if (_prods[index].offer && _prods[index].offer > 0) {
        price = price + ((_prods[index].price - (+(_prods[index].price * (_prods[index].offer / 100.0)).toFixed(3))) * _prods[index].quantity);
      }
      else {
        price = price + (_prods[index].price * _prods[index].quantity)
      }
    }
    setPriceCalculated(price)
  }, [cartProducts]);

  let onSubmit = async () => {
    if (!address) {
      showInfo(I18n.t('You must choose an address first'));
      return;
    }
    // if (paymentMethod === 'CREDIT') {
    //   // setModalRejectVisible(true);
    //   return;
    // }
    let data = { address: address.id, paymentMethod: paymentMethod };
    let products = [];
    await cartProducts.map(item => {
      if (item.size)
        products.push({ product: item.product.id, quantity: item.quantity, colorId: item.color._id, sizeId: item.size._id });
      else
        products.push({ product: item.product.id, quantity: item.quantity, colorId: item.color._id, });
    });
    if (discount) {
      data.promoCode = discount.id;
    }
    if (notes) {
      data.notes = notes;
    }
    if (coin) {
      data.moneyReminder = true;
    }
    data.ifNotAvailable = select;
    data.products = products;
    setLoading(true);
    axios
      .post(`${API_ENDPOINT}/order`, data, {
        headers: {
          Authorization: props.token ? props.token : `Bearer ${props.visitorToken}`,
        },
      })
      .then(res => {
        setLoading(false);
        if (paymentMethod === 'CREDIT') {
          Navigation.push({ name: 'PaymentVisa', passProps: { data: res.data, order: data } });
          return;
        }
        rtl
          ? Navigation.navigateToHomeAr(true)
          : Navigation.navigateToHome(false);
        props.modifyCart([], 0);
        setTimeout(() => {
          showSuccess(I18n.t('Orders were successfully ordered'));
        }, 100);
      })
      .catch(error => {
        console.log("error ", error)
        console.log("error ", error.response)

        setLoading(false);
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (error.response.status === 422) {
          showError(error.response.data.errors[0].msg);
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  return (
    <Wrapper loading={loading}>
      <View flex stretch centerX backgroundColor="bg">
        <Header backgroundColor="white" title={I18n.t('confirmPayment')} />
        {!address ? (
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
              <View flex={0.5} backgroundColor="white" stretch />
              <View flex={0.5} backgroundColor="transparent" stretch />
            </View>
            <View
              stretch
              center
              mh={10}
              backgroundColor={'secondary'}
              elevation={5}
              onPress={() => {
                //
                Navigation.push({
                  name: 'AddressesList',
                  passProps: {
                    payment: true,
                    selectAddress: data => setAddress(data),
                  },
                });
              }}>
              <View row center mv={4}>
                <Icon
                  type={'Feather'}
                  name={'plus'}
                  size={12}
                  color={'white'}
                />
                <Text size={9} color={'white'} bold>
                  {I18n.t('Add address')}
                </Text>
              </View>
            </View>
          </View>
        ) : null}
        <View stretch flex>
          <ScrollView stretch flex centerX>
            {/* {address ? (
              <View height={6} stretch backgroundColor={'primary'} />
            ) : null} */}
            {address ? (
              <View stretch mh={2} >
                <Row
                  data={address}
                  payment={true}
                  onUpdate={data1 => {
                    setAddress(data1);
                  }}
                  onDelete={() => {
                    setAddress(false);
                  }}
                />
              </View>
            ) : null}

            <View width={70} bw={0.5} bc={'grey'} mv={7} />

            <Text size={9} mh={2} mb={5}>
              {I18n.t('choosePayMethod')}
            </Text>

            <View
              stretch
              mh={2}
              pv={6}
              row
              backgroundColor={'white'}
            >
              <View flex row mh={4}>
                <RadioButton
                  onPress={val => {
                    setPaymentMethod('CREDIT');
                  }}
                  status={paymentMethod === 'CREDIT'}
                  value={paymentMethod === 'CREDIT'}
                  square
                  color={paymentMethod === 'CREDIT' ? colors.primary : 'gray'}
                />
                <Text
                  size={8}
                  mh={2}
                  color={paymentMethod === 'CREDIT' ? 'secondary' : 'gray'}
                >
                  {I18n.t('visa')}
                </Text>
              </View>
              <View flex={0.2} style={{ justifyContent: 'flex-end' }}>
                <Icon
                  type={'Ionicons'}
                  name={'md-card'}
                  size={12}
                  color={paymentMethod === 'CREDIT' ? 'secondary' : 'gray'}
                />
              </View>
            </View>

            {/* <View
              stretch
              mh={10}
              mv={6}
              pv={6}
              row
              backgroundColor={'white'}
              >
              <View flex row mh={4}>
                <RadioButton
                  onPress={val => {
                    setPaymentMethod('CREDIT_ON_RECIVED');
                  }}
                  status={paymentMethod === 'CREDIT_ON_RECIVED'}
                  value={paymentMethod === 'CREDIT_ON_RECIVED'}
                  square
                  color={
                    paymentMethod === 'CREDIT_ON_RECIVED' ? 'secondary' : 'gray'
                  }
                />
                <Text
                  size={8}
                  mh={2}
                  color={
                    paymentMethod === 'CREDIT_ON_RECIVED' ? 'secondary' : 'gray'
                  }
                  bold>
                  {I18n.t('visa on delivery')}
                </Text>
              </View>
              <View flex={0.2} style={{ justifyContent: 'flex-end' }}>
                <Icon
                  type={'Ionicons'}
                  name={'md-card'}
                  size={12}
                  color={
                    paymentMethod === 'CREDIT_ON_RECIVED' ? 'secondary' : 'gray'
                  }
                />
              </View>
            </View> */}

            <View
              stretch
              mv={3}
              mh={2}
              pv={6}
              row
              backgroundColor={'white'}
            >
              <View flex row mh={4}>
                <RadioButton
                  onPress={val => {
                    setPaymentMethod('CASH');
                  }}
                  status={paymentMethod === 'CASH'}
                  value={paymentMethod === 'CASH'}
                  square
                  color={paymentMethod === 'CASH' ? colors.primary : 'gray'}
                />
                <Text
                  size={8}
                  mh={2}
                  color={paymentMethod === 'CASH' ? 'secondary' : 'gray'}
                >
                  {I18n.t('cash')}
                </Text>
              </View>
              <View flex={0.2} style={{ justifyContent: 'flex-end' }}>
                <Icon
                  type={'FontAwesome'}
                  circleRadius={8}
                  bw={3}
                  bc={paymentMethod === 'CASH' ? 'secondary' : 'gray'}
                  backgroundColor={'transparent'}
                  name={'dollar'}
                  size={9}
                  color={paymentMethod === 'CASH' ? 'secondary' : 'gray'}
                />
              </View>
            </View>

            {paymentMethod === 'CASH' ? (
              <View stretch row mh={10} mv={3}>
                <RadioButton
                  onPress={val => {
                    setUseCoin(!coin);
                  }}
                  status={coin === true}
                  value={coin === true}
                  square
                  color={'thirdly'}
                />
                <Text size={8} mh={2} color={'thirdly'} >
                  {I18n.t('do you want coin ?')}
                </Text>
              </View>
            ) : null}

            <View width={70} bw={0.5} bc={'grey'} mv={5} />

            <Text size={9} mh={2} mv={5}>
              {I18n.t('specialNotes')}
            </Text>

            <TextArea
              backgroundColor={'white'}
              mh={2}
              color="#959595"
              placeholderColor="#959595"
              mt={5}
              mb={4}
              size={8}
              bold bw={0}
              centerText
              height={15}
              placeholder={I18n.t('writeYourNotes')}
              onChangeText={text => {
                setNotes(text);
              }}
            />
            <View width={70} bw={0.5} bc={'grey'} mb={5} />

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
              mh={2}
              mt={4}
              backgroundColor={colors.secondary}
              title={I18n.t('reviewCart')}
              color={'white'}

              onPress={() => {
                Navigation.pop();
              }}
            />
            <Button
              stretch
              mb={10}
              mh={2}
              backgroundColor={colors.primary}
              title={I18n.t('Confirm and Execution Order')}
              color={'white'}

              processing={loading}
              onPress={
                loading
                  ? null
                  : () => {
                    onSubmit();
                  }
              }
            />
          </ScrollView>
        </View>
        <ModalReject
          visible={ModalRejectVisible}
          title={I18n.t('Not available now')}
          message={I18n.t('Pay by credit card')}
          changeState={val => {
            setModalRejectVisible(val);
          }}
        />
      </View>
    </Wrapper>
  );
}

const mapStateToProps = state => {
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

export default connect(
  mapStateToProps,
  { getSlider, modifyCart },
)(Payment);
