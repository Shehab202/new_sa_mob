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
  Image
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
import { Platform } from 'react-native';
import { GooglePay } from 'react-native-google-pay';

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
    let price = 0;
    _prods.map((item, index) => {
      price += item.price;
    });
    setPriceCalculated(price);
  }, [cartProducts]);

  const payWithGooglePay = () => {
    const allowedCardNetworks = ['VISA', 'MASTERCARD'];
    const allowedCardAuthMethods = ['PAN_ONLY', 'CRYPTOGRAM_3DS'];

    const requestData = {
      cardPaymentMethod: {
        tokenizationSpecification: {
          type: 'PAYMENT_GATEWAY',
          // stripe (see Example):
          gateway: 'stripe',
          gatewayMerchantId: '775068913982217429',
          stripe: {
            // pk_test_TYooMQauvdEDq54NiTphI7jx
            publishableKey: 'pk_sbox_mcpmiwewzywc5i47xnmdftu7wq5',
            version: '2018-11-08',
          },
          // other:
          gateway: 'example',
          gatewayMerchantId: '775068913982217429',
        },
        allowedCardNetworks,
        allowedCardAuthMethods,
      },
      transaction: {
        totalPrice: '10',
        totalPriceStatus: 'FINAL',
        currencyCode: 'EGP',
      },
      merchantName: 'yourcar different',
    };

    GooglePay.setEnvironment(GooglePay.ENVIRONMENT_TEST);

    // Check if Google Pay is available
    GooglePay.isReadyToPay(allowedCardNetworks, allowedCardAuthMethods)
      .then((ready) => {
        if (ready) {
          // Request payment token
          GooglePay.requestPayment(requestData)
            .then((token) => {
              // Send a token to your payment gateway
              console.log("TOKEN:::: ", token);
              setLoading(false);
            })
            .catch((error) => {
              console.log(error.code, error.message)
              setLoading(false);
            });
        }
      })
  }

  let onSubmit = async () => {
    // if (!address) {
    //   showInfo(I18n.t('You must choose an address first'));
    //   return;
    // }
    if (paymentMethod === 'CASH') {
      // setModalRejectVisible(true);
      showInfo(I18n.t('You must choose payment method first'));
      return;
    }
    let data = {
      paymentMethod: paymentMethod,
      // deliveryType: 'TO_HOME' 
    };
    if (address) {
      data.address = address.id;
    }
    let product = props.cartProducts[0].id;
    // await cartProducts.map(item => {
    //   if (item.size)
    //     products.push({ product: item.product.id, quantity: item.quantity, colorId: item.color._id, sizeId: item.size._id });
    //   else
    //     products.push({ product: item.product.id, quantity: item.quantity, colorId: item.color._id, });
    // });
    if (discount) {
      data.promoCode = discount.id;
    }
    if (notes) {
      data.notes = notes;
    }
    // if (coin) {
    //   data.moneyReminder = true;
    // }
    // data.ifNotAvailable = select;
    data.product = product;
    setLoading(true);
    if (paymentMethod === 'GOOGLE_PAY') {
      return payWithGooglePay();
    }
    axios
      .post(`${API_ENDPOINT}/order`, data, {
        headers: {
          Authorization: props.token ? props.token : `Bearer ${props.visitorToken}`,
        },
      })
      .then(res => {
        setLoading(false);
        console.log("RESULT ORDER:::: ", res.data);
        if (paymentMethod !== 'CASH' && paymentMethod !== 'BANK_TRANSFER' && paymentMethod !== 'SADAD') {
          Navigation.push({ name: 'PaymentVisa', passProps: { data: res.data, order: data, paymentMethod: paymentMethod } });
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

  let renderIncExMessage = () => {
    if (cartProducts && cartProducts.length > 0) {
      let _data = cartProducts[0].product;
      return (
        <View stretch mh={4}>
          {_data.includingTaxesAndPlatesExceptInsurance ? <Text color="secondaryText" size={5} numberOfLines={1} mt={-1}>{I18n.t('incTaxAndPlateExInsurance')}</Text> : null}
          {_data.includingTransferAndOwnershipExceptInsurance ? <Text color="secondaryText" size={5} numberOfLines={1} mt={-1}>{I18n.t('incTransferAndOwnerExInsurance')}</Text> : null}
          {_data.includingAndExceptCustomsAndTaxes ? <Text color="secondaryText" size={5} numberOfLines={1} mt={-1}>{I18n.t('incAndExCustomsAndTaxes')}</Text> : null}
        </View>
      );
    }
    return null;
  }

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

          </View>
        ) : null}
        <View stretch flex>
          <ScrollView stretch flex centerX>
            {/* {address ? (
              <View height={6} stretch backgroundColor={'primary'} />
            ) : null} */}

            <View stretch mh={4} mt={4}>
              <View row stretch>
                <View stretch style={{ justifyContent: 'flex-start' }} mt={5}>
                  <Icon name="asterisk" type="FontAwesome" color="#E30613" size={4} />
                </View>
                <Text size={6} ph={3}>{`${I18n.t('orderStep1_1')} ${cartProducts && cartProducts.length > 0 ? cartProducts[0].product.category.carReservationPrice : ''} ${I18n.t('EG')} ${I18n.t('orderStep1_2')}`}</Text>
              </View>

              <View row stretch mt={2}>
                <View stretch style={{ justifyContent: 'flex-start' }} mt={5}>
                  <Icon name="asterisk" type="FontAwesome" color="#E30613" size={4} />
                </View>
                <Text size={6} ph={3}>{I18n.t('orderStep2')}</Text>
              </View>

              <View row stretch mt={2}>
                <View stretch style={{ justifyContent: 'flex-start' }} mt={5}>
                  <Icon name="asterisk" type="FontAwesome" color="#E30613" size={4} />
                </View>
                <Text size={6} ph={3}>{I18n.t('orderStep3')}</Text>
              </View>
            </View>

            <View width={70} bw={1} bc={'#E2E2E2'} mt={7} mb={3} />

            <Text size={7} bold mh={2} mb={5}>
              {I18n.t('choosePayMethod')}
            </Text>

            <View
              stretch
              mh={4}
              pv={3}
              center
              row
              borderRadius={3}
              backgroundColor={'white'}
            >
              <View flex row mh={4}>
                <Text
                  size={6.5}
                  mt={Platform.OS === 'ios' ? 0 : -2}
                  bold
                  mh={3}
                  color={paymentMethod === 'MADA' ? 'secondary' : 'secondaryText'}
                >
                  {I18n.t('madaCard')}
                </Text>
                <Image source={require('../../assets/images/mada.png')} width={12} height={5} resizeMode="contain" />
              </View>
              <View stretch center>
                <RadioButton
                  onPress={val => {
                    setPaymentMethod('MADA');
                  }}
                  status={paymentMethod === 'MADA'}
                  value={paymentMethod === 'MADA'}
                  color={paymentMethod === 'MADA' ? colors.secondary : 'secondaryText'}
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
              mh={4}
              mt={4}
              pv={3}
              center
              row
              borderRadius={3}
              backgroundColor={'white'}
            >
              <View flex row mh={4}>
                <Text
                  size={6.5}
                  mt={Platform.OS === 'ios' ? 0 : -2}
                  bold
                  mh={3}
                  color={paymentMethod === 'VISA_MASTERCARD' ? 'secondary' : 'secondaryText'}
                >
                  {I18n.t('visaMasterCard')}
                </Text>
                <Image source={require('../../assets/images/visa.png')} width={12} height={5} resizeMode="contain" />
              </View>
              <View stretch center>
                <RadioButton
                  onPress={val => {
                    setPaymentMethod('VISA_MASTERCARD');
                  }}
                  status={paymentMethod === 'VISA_MASTERCARD'}
                  value={paymentMethod === 'VISA_MASTERCARD'}
                  color={paymentMethod === 'VISA_MASTERCARD' ? colors.secondary : 'secondaryText'}
                />
              </View>
            </View>

            <View
              stretch
              mh={4}
              mt={4}
              pv={3}
              center
              row
              borderRadius={3}
              backgroundColor={'white'}
            >
              <View flex row mh={4}>
                <Text
                  size={6.5}
                  mt={Platform.OS === 'ios' ? 0 : -2}
                  bold
                  mh={3}
                  color={paymentMethod === 'SADAD' ? 'secondary' : 'secondaryText'}
                >
                  {I18n.t('sadadService')}
                </Text>
                <Image source={require('../../assets/images/sadad.png')} width={12} height={5} resizeMode="contain" />
              </View>
              <View stretch center>
                <RadioButton
                  onPress={val => {
                    setPaymentMethod('SADAD');
                  }}
                  status={paymentMethod === 'SADAD'}
                  value={paymentMethod === 'SADAD'}
                  color={paymentMethod === 'SADAD' ? colors.secondary : 'secondaryText'}
                />
              </View>
            </View>

            {Platform.OS === 'ios' ? <View
              stretch
              mh={4}
              mt={4}
              pv={3}
              center
              row
              borderRadius={3}
              backgroundColor={'white'}
            >
              <View flex row mh={4}>
                <Text
                  size={6.5}
                  bold
                  mh={3}
                  color={paymentMethod === 'APPLE_PAY' ? 'secondary' : 'secondaryText'}
                >
                  {I18n.t('applePay')}
                </Text>
                <Image source={require('../../assets/images/applePay.png')} width={14} height={5} resizeMode="contain" />
              </View>
              <View stretch center>
                <RadioButton
                  onPress={val => {
                    setPaymentMethod('APPLE_PAY');
                  }}
                  status={paymentMethod === 'APPLE_PAY'}
                  value={paymentMethod === 'APPLE_PAY'}
                  color={paymentMethod === 'APPLE_PAY' ? colors.secondary : 'secondaryText'}
                />
              </View>
            </View> : null}

            {/* {Platform.OS === 'android' ? <View
              stretch
              mh={4}
              mt={4}
              pv={3}
              center
              row
              borderRadius={3}
              backgroundColor={'white'}
            >
              <View flex row mh={4}>
                <Text
                  size={6.5}
                  bold
                  mh={3}
                  color={paymentMethod === 'GOOGLE_PAY' ? 'secondary' : 'secondaryText'}
                >
                  {I18n.t('googlePay')}
                </Text>
                <Image source={require('../../assets/images/googlePay.png')} width={14} height={5} resizeMode="contain" />
              </View>
              <View stretch center>
                <RadioButton
                  onPress={val => {
                    setPaymentMethod('GOOGLE_PAY');
                  }}
                  status={paymentMethod === 'GOOGLE_PAY'}
                  value={paymentMethod === 'GOOGLE_PAY'}
                  color={paymentMethod === 'GOOGLE_PAY' ? colors.secondary : 'secondaryText'}
                />
              </View>
            </View> : null} */}

            <View stretch mh={4} mt={4}>
              <View
                stretch
                pv={3}
                center
                row
                borderRadius={3}
                backgroundColor={'white'}
              >
                <View flex row mh={4}>
                  <Text
                    size={6.5}
                    mt={Platform.OS === 'ios' ? 0 : -2}
                    bold
                    mh={3}
                    color={paymentMethod === 'BANK_TRANSFER' ? 'secondary' : 'secondaryText'}
                  >
                    {I18n.t('bankTransfer')}
                  </Text>
                  <Image source={require('../../assets/images/transfer.png')} width={10} height={4.5} resizeMode="contain" />
                </View>
                <View stretch center>
                  <RadioButton
                    onPress={val => {
                      setPaymentMethod('BANK_TRANSFER');
                    }}
                    status={paymentMethod === 'BANK_TRANSFER'}
                    value={paymentMethod === 'BANK_TRANSFER'}
                    color={paymentMethod === 'BANK_TRANSFER' ? colors.secondary : 'secondaryText'}
                  />
                </View>
              </View>

              <View stretch mh={1}>
                <Text bold size={6} color="primary">{`${I18n.t('bankName')} : ${typeof company.bankTransferName === 'object' ? rtl ? company.bankTransferName.ar : company.bankTransferName.en : company.bankTransferName}`}</Text>
                <Text bold size={6} color="primary">{`${I18n.t('accountNo')} : ${company.bankTransferAccountNumber}`}</Text>
                <Text bold size={6} color="primary">{`${I18n.t('iban')} : ${company.bankTransferIBAN}`}</Text>
                <Text bold size={6} color="primary">{`${I18n.t('receiverName')} : ${typeof company.bankTransferBeneficiaryName === 'object' ? rtl ? company.bankTransferBeneficiaryName.ar : company.bankTransferBeneficiaryName.en : company.bankTransferBeneficiaryName}`}</Text>
              </View>
            </View>

            <View width={70} bw={1} bc={'#E2E2E2'} mt={6} mb={3} />

            <View stretch mt={4} mh={4} backgroundColor={'white'} pb={3}>
              <View stretch center backgroundColor={'#D8D8D8'}>
                <Text size={7} mt={2} mb={3} numberOfLines={1} bold color={'primaryText'}>
                  {I18n.t('Procurement statement')}
                </Text>
              </View>
              <Text
                size={6.5}
                mh={4}
                numberOfLines={1} bold
                color={'primaryText'}>{`${I18n.t('totalItems')}: ${cartCount} ${cartCount < 2 ? I18n.t('item1') : I18n.t('items1')
                  }`}</Text>
              <Text
                size={6.5}
                mh={4}
                numberOfLines={1} bold
                color={'primaryText'}>{`${I18n.t('The amount')} : ${parseFloat(
                  priceCalculated,
                ).toFixed(2)} ${I18n.t('EG')}`}</Text>
            </View>
            {discount ? (
              <View stretch mt={3} mh={4} backgroundColor={'white'} pb={3}>
                <Text size={6.5} mh={4} bold color={'primaryText'} numberOfLines={1}>{`${I18n.t(
                  'discount',
                )} : ${discount.discount} ${discount.promoCodeType === 'RATIO' ? '%' : I18n.t('EG')
                  }`}</Text>
                <Text size={6.5} mh={4} bold color={'primaryText'} numberOfLines={1}>{`${I18n.t(
                  'discount value',
                )} : ${(parseFloat(priceCalculated).toFixed(2) * discount.discount) / 100
                  } ${I18n.t('EG')}`}</Text>
              </View>
            ) : null}
            {address ? <View
              stretch
              mh={4}
              mt={3}
              backgroundColor={'white'}
              pb={3}>
              <Text size={6.5} mh={4} bold color={'primaryText'} numberOfLines={1}>{`${I18n.t(
                'deliveryFees',
              )} : ${address.city.transportationPrice} ${I18n.t('EG')}`}</Text>
            </View> : null}
            <View
              stretch
              // mb={10}
              mh={4}
              mt={3}
              backgroundColor={'white'}
              pb={3}>
              {/* <Text size={8} mh={4} numberOfLines={1}>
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
              </Text> */}
              <Text
                size={6.5}
                mh={4}
                bold
                numberOfLines={1}
                color={'secondary'}>{`${I18n.t('total')} : ${discount
                  ? discount.promoCodeType === 'RATIO'
                    ? parseFloat(
                      priceCalculated -
                      (discount.discount * priceCalculated) / 100
                      + (address ? address.city.transportationPrice : 0)
                      // + ((priceCalculated - (discount.discount * priceCalculated) / 100) * company.taxes) / 100,
                    ).toFixed(2)
                    : parseFloat(
                      priceCalculated - discount.discount + (address ? address.city.transportationPrice : 0)
                      // (discount.discount * priceCalculated) / 100 +
                      // company.transportPrice
                      // + priceCalculated -
                      // discount.discount +
                      // (company.taxes * (priceCalculated - discount.discount)) / 100,
                    ).toFixed(2)
                  : parseFloat(
                    priceCalculated + (address ? address.city.transportationPrice : 0)
                    // + company.transportPrice
                    // + (priceCalculated * company.taxes) / 100,
                  ).toFixed(2)
                  } ${I18n.t('EG')}`}</Text>
              {/* <Text color="secondaryText" mh={4} mt={-1} size={5.5}>{I18n.t('incVAT')}</Text> */}
              {renderIncExMessage()}
            </View>

            <View
              stretch
              mh={4}
              mt={3}
              backgroundColor={'white'}
              pb={3}>
              <Text
                size={6.5}
                mh={4}
                bold
                numberOfLines={1}
                color={'secondary'}>{`${I18n.t('carDeposit')} : ${cartProducts && cartProducts.length > 0 ? cartProducts[0].product.category.carReservationPrice : ''} ${I18n.t('EG')}`}</Text>
            </View>

            <View
              stretch
              mb={10}
              mh={4}
              mt={3}
              backgroundColor={'white'}
              pb={3}>
              <Text
                size={6.5}
                mh={4}
                bold
                numberOfLines={1}
                color={'secondary'}>{`${I18n.t('remainderValue')} : ${(discount
                  ? discount.promoCodeType === 'RATIO'
                    ? parseFloat(
                      priceCalculated -
                      (discount.discount * priceCalculated) / 100
                      + (address ? address.city.transportationPrice : 0)
                      // + ((priceCalculated - (discount.discount * priceCalculated) / 100) * company.taxes) / 100,
                    ).toFixed(2)
                    : parseFloat(
                      priceCalculated - discount.discount + (address ? address.city.transportationPrice : 0)
                      // (discount.discount * priceCalculated) / 100 +
                      // company.transportPrice
                      // + priceCalculated -
                      // discount.discount +
                      // (company.taxes * (priceCalculated - discount.discount)) / 100,
                    ).toFixed(2)
                  : parseFloat(
                    priceCalculated + (address ? address.city.transportationPrice : 0)
                    // + company.transportPrice
                    // + (priceCalculated * company.taxes) / 100,
                  ).toFixed(2)
                ) - (cartProducts && cartProducts.length > 0 ? cartProducts[0].product.category.carReservationPrice : 0)} ${I18n.t('EG')}`}</Text>
            </View>

            <Button
              stretch
              mb={6}
              mh={4}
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

            <View width={70} bw={1} bc={'#E2E2E2'} mt={2} mb={3} />

            {address ? (
              <View stretch mh={4}>
                <Row
                  data={address}
                  payment={true}
                  onClick={() => {
                    Navigation.push({
                      name: 'AddressesList',
                      passProps: {
                        payment: true,
                        selectAddress: data => setAddress(data),
                      },
                    });
                  }}
                  onUpdate={data1 => {
                    setAddress(data1);
                  }}
                  onDelete={() => {
                    setAddress(false);
                  }}
                />
              </View>
            ) : <View
              stretch
              center
              mt={4}
              mh={10}
              backgroundColor={'primary'}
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
                  size={10}
                  color={'white'}
                />
                <Text size={6.5} mt={-1} color={'white'} bold>
                  {I18n.t('Add address')}
                </Text>
              </View>
            </View>}

            <View width={70} bw={1} bc={'#E2E2E2'} mt={8} mb={3} />

            {/* <Text size={9} mh={2} mv={5}>
              {I18n.t('specialNotes')}
            </Text> */}

            <View stretch mh={4}>
              <View style={{ position: 'absolute', left: rtl ? undefined : 8, right: rtl ? 8 : undefined, top: 0, zIndex: 201 }}>
                <Text ph={3} size={6.5} bold backgroundColor="bg">{I18n.t('specialNotes')}</Text>
              </View>
              <TextArea
                mt={7}
                backgroundColor={'transparent'}
                color="primary"
                placeholderColor="#959595"
                borderRadius={3}
                mb={4}
                size={6.5}
                bw={1}
                bc="#D9D9D9"
                height={20}
                placeholder={I18n.t('writeYourNotes')}
                onChangeText={text => {
                  setNotes(text);
                }}
              />
            </View>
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
