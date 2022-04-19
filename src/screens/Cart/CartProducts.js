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
import ProductItemCart from '../../components/ProductItemCart';
import ModalWarning from '../../components/Modal/ModalWarning';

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
  const [priceCalculated, setPriceCalculated] = useState(0);
  const [modalWarningPhoneVisible, setModalWarningPhoneVisible] = useState(false);

  useEffect(() => {
    let totalPrice = 0;
    cartProducts.map((item) => {
      totalPrice += item.price;
    })
    setPriceCalculated(totalPrice);
  }, [cartProducts]);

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

  let renderForm = ({ injectFormProps, handleSubmit, errors }) => (
    <View stretch mt={8} mb={5} row mh={4}>
      <Input
        flex
        // height={5}
        {...injectFormProps('code')}
        bold
        noMargin
        padding={0}
        size={6.5}
        borderRadius={0}
        backgroundColor={'white'}
        stretch
        placeholder={I18n.t('discountCode')}
      />
      <View
        stretch
        style={{ justifyContent: 'center' }}
        touchableOpacity
        backgroundColor={'secondary'}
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
          <ScrollView stretch flex centerX flexGrow>
            <FlatList
              data={cartProducts}
              style={{
                flex: 1,
                width: '100%',
                marginTop: 5,
                // transform: [{ scaleX: rtl ? -1 : 1 }],
              }}
              renderItem={({ item, index }) => (
                <ProductItemCart
                  key={item.product.id}
                  data={item}
                  index={index}
                  cart={true}
                  removeID={item.product.id}
                />
              )}
              keyExtractor={(item) => item.id}
            // numColumns={2}
            // columnWrapperStyle={{ justifyContent: 'space-between' }}
            />

            <View width={70} bw={0.5} bc={'#E2E2E2'} mt={8} />
            <Form
              schema={{
                code: '',
              }}
              onSubmit={onSubmit}
              render={renderForm}
              validationSchema={validationSchema}
            />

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
            <View
              stretch
              // mh={10}
              mh={4}
              mt={3}
              backgroundColor={'white'}
              pb={3}>
              {/* <Text size={6.5} mh={4} numberOfLines={1}>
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
                      // + company.transportPrice
                      // + ((priceCalculated - (discount.discount * priceCalculated) / 100) * company.taxes) / 100,
                    ).toFixed(2)
                    : parseFloat(
                      priceCalculated - discount.discount
                      // (discount.discount * priceCalculated) / 100 
                      // + company.transportPrice
                      // + priceCalculated -
                      // discount.discount +
                      // (company.taxes * (priceCalculated - discount.discount)) / 100,
                    ).toFixed(2)
                  : parseFloat(
                    priceCalculated
                    // + company.transportPrice
                    // + (priceCalculated * company.taxes) / 100,
                  ).toFixed(2)
                  } ${I18n.t('EG')}`}</Text>
              {/* <Text color="secondaryText" mh={4} mt={-1} size={5.5}>{I18n.t('incVAT')}</Text> */}
              {renderIncExMessage()}
            </View>
            <View
              stretch
              // mh={10}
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
              // mh={10}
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
                      // + company.transportPrice
                      // + ((priceCalculated - (discount.discount * priceCalculated) / 100) * company.taxes) / 100,
                    ).toFixed(2)
                    : parseFloat(
                      priceCalculated - discount.discount
                      // (discount.discount * priceCalculated) / 100 
                      // + company.transportPrice
                      // + priceCalculated -
                      // discount.discount +
                      // (company.taxes * (priceCalculated - discount.discount)) / 100,
                    ).toFixed(2)
                  : parseFloat(
                    priceCalculated
                    // + company.transportPrice
                    // + (priceCalculated * company.taxes) / 100,
                  ).toFixed(2)
                ) - (cartProducts && cartProducts.length > 0 ? cartProducts[0].product.category.carReservationPrice : 0)} ${I18n.t('EG')}`}</Text>
            </View>
            <View flex stretch style={{ justifyContent: 'flex-end' }}>
              <Button
                stretch
                mb={5}
                mh={4}
                // mh={10}
                backgroundColor={'primary'}
                title={I18n.t('Payment now')}
                color={'white'}
                onPress={() => {
                  if (token) {
                    if (!props.user.phone) {
                      setModalWarningPhoneVisible(true);
                    }
                    else {
                      Navigation.push({
                        name: 'Payment',
                        passProps: { discount: discount },
                      });
                    }
                  }
                  else { setVisibleModalLogin(true); }
                }}
              />
            </View>
          </ScrollView>
        </View>
      ) : (
        <View centerX flex stretch backgroundColor={'bg'}>
          <Header title={I18n.t('shopping basket')} backgroundColor="white" />
          <View center flex stretch>
            <View center>
              <Image source={require('../../assets/images/noCart.png')} equalSize={20} resizeMode="contain" />
            </View>
            <Text color={colors.secondaryText} bold mv={5}>
              {I18n.t('cart is empty')}
            </Text>
          </View>
        </View>
      )}

      <ModalLogin
        visible={visibleModalLogin}
        changeState={() => {
          setVisibleModalLogin(false);
        }}
      />
      <ModalWarning
        visible={modalWarningPhoneVisible}
        changeState={() => {
          setModalWarningPhoneVisible(false);
        }}
        title={I18n.t('phoneRequired')}
        showButton={true}
      />
      {/* <ModalAddress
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
      /> */}
      {/* <ModalReject
        visible={ModalRejectVisible}
        message={`${I18n.t('minimumCharge')} ${company.minimumOrder} ${I18n.t(
          'EG',
        )}`}
        title={I18n.t('You cannot pay')}
        changeState={(val) => {
          setModalRejectVisible(val);
        }}
      /> */}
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
