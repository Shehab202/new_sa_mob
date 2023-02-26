/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  Icon,
  Wrapper,
  ScrollView,
  List,
  Button,
  showSuccess,
  showError,
  Image,
  showInfo,
  Navigation,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import moment from 'moment';
import { View as NativeView } from 'react-native';
import Header from '../../components/Header';
import ProductItemGrid from '../../components/ProductItemGrid';
import ModalDelete from '../../components/Modal/ModalDelete';
import axios from 'axios';
import { API_ENDPOINT } from '../../configs';
import Indicator from '../../ui/Indicator';
import colors from '../../ui/defaults/colors';
import ProductItemCart from '../../components/ProductItemCart';
import { refreshList } from '../../actions/list';
import { calculatePriceOrder } from '../../ui/utils/calculatePrice';

function OrderDetails(props) {
  const { rtl, order, company } = props;
  const [data, setData] = useState({});
  const [currentPosition, setCurrentPosition] = useState('');
  const [labels, setLabels] = useState([]);
  const [customStyles, setCustomStyles] = useState({});
  const [visibleModalDelete, setVisibleModalDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState(false);
  const [deliveryTypeS, setDeliveryTypeS] = useState('');
  const [deliveryTypeData, setDeliveryTypeData] = useState('');
  const [loadingSetType, setLoadingSetType] = useState(false);
  const [address, setAddress] = useState(null);
  const [priceAfterOffer, setPriceAfterOffer] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (order.id === data.id) {
      setData(order);
    }
  }, [order, data]);

  let fetchData = () => {
    setLoadingData(true);
    setError(false);
    setData({});
    axios
      .get(`${API_ENDPOINT}/order/${props.data.id}`)
      .then((res) => {
        setData(res.data);
        // console.log("ORDER DATA::: ", res.data);
        setPriceAfterOffer(calculatePriceOrder(res.data));
        if (res.data.deliveryType) {
          setDeliveryTypeS(res.data.deliveryType);
          setDeliveryTypeData(res.data.deliveryType);
        }
        setLoadingData(false);
        setError(false);
      })
      .catch(() => {
        setError(true);
        setLoadingData(false);
        setData({});
      });
  };

  let onsubmit = () => {
    axios
      .put(`${API_ENDPOINT}/order/${data.id}/canceled`)
      .then((res) => {
        setLoading(false);
        setData(res.data);
        setVisibleModalDelete(false);
        props.onCancel(res.data);
        props.refreshList(['orders']);
        showSuccess(I18n.t('The order has been successfully canceled'));
      })
      .catch((error1) => {
        setLoading(false);
        if (!error1.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (error1.response.status === 422) {
          showError(error1.response.data.errors[0].msg);
        } else {
          showError(error1.response.data.errors);
        }
      });
  };

  let submitDeliveryType = (address = null) => {
    if (!deliveryTypeS) {
      showInfo(I18n.t('deliveryTypeMustBeSet'));
      return;
    }
    setLoadingSetType(true);
    let _data = {
      deliveryType: deliveryTypeS,
    }
    if (deliveryTypeS === 'TO_HOME') {
      if (!data.address && !address) {
        showInfo(I18n.t('Should select address'));
        setLoadingSetType(false);
        Navigation.push({
          name: 'AddressesList',
          passProps: {
            payment: true,
            selectAddress: data => {
              submitDeliveryType(data);
            },
          },
        });
        return;
      }
      else {
        _data.address = address ? address.id : data.address.id;
      }
    }
    axios.post(`${API_ENDPOINT}/order/${data.id}/deliveryType`, _data).then(res => {
      console.log("RES::: ", res);
      props.refreshList(['orders', 'notificationList']);
      showSuccess(I18n.t('deliveryTypeSetSuccess'));
      setLoadingSetType(false);
      fetchData();
    }).catch(error => {
      console.log("error ", error)
      console.log("error ", error.response)
      setLoadingSetType(false);
      if (!error.response) {
        showError(I18n.t('ui-networkConnectionError'));
        return;
      } else if (error.response.status === 422) {
        showError(error.response.data.errors[0].msg);
      } else {
        showError(error.response.data.errors);
      }
    })
  }

  let renderIncExMessage = () => {
    return (
      <View stretch mh={4}>
        {data.product.includingTaxesAndPlatesExceptInsurance ? <Text color="secondaryText" size={5} numberOfLines={1} mt={-1}>{I18n.t('incTaxAndPlateExInsurance')}</Text> : null}
        {data.product.includingTransferAndOwnershipExceptInsurance ? <Text color="secondaryText" size={5} numberOfLines={1} mt={-1}>{I18n.t('incTransferAndOwnerExInsurance')}</Text> : null}
        {data.product.includingAndExceptCustomsAndTaxes ? <Text color="secondaryText" size={5} numberOfLines={1} mt={-1}>{I18n.t('incAndExCustomsAndTaxes')}</Text> : null}
      </View>
    );
  }

  return (
    <Wrapper loading={loading}>
      <View flex stretch backgroundColor="bg">
        <Header
          backgroundColor="white"
          size={6.5}
          title={`${I18n.t('Order number')}:`}
          subTitleColor={true}
          subTitle={`${data.orderNumber ? data.orderNumber : ''}`}
        />
        {loadingData || error ? (
          <View flex stretch center>
            {loadingData ? (
              <Indicator size={10} />
            ) : (
              <View stretch center>
                <Text color="red">{I18n.t('ui-error-happened')}</Text>
                <Button
                  backgroundColor="primary"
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

            <View stretch backgroundColor='white' borderRadius={3} p={3} mh={4} mb={2} mt={4}>
              <View flex stretch ph={2} pv={2}>
                <Text size={6.5} color="secondaryText" mt={-2}>{`${I18n.t('Order number')}: ${data.orderNumber
                  }`}</Text>
                <Text size={6.5} color="secondaryText" mt={-2}>
                  {moment(data.createdAt).format('DD/MM/YYYY - hh:mm A')}
                </Text>
                <Text color="secondaryText" bold size={6.5} mt={-2}>{data.product.category.name}</Text>
                <Text bold size={6.5} mt={-2}>{I18n.t('orderStatus')}</Text>
              </View>

              <View stretch mb={2} mh={2} mt={1} backgroundColor='rgba(227,6,19,0.1)' center pt={1} pb={2}>
                <Text color="thirdly" size={6} mt={-1} style={{ textAlign: 'center' }}>{I18n.t(`${data.status}`)}</Text>
              </View>

              {data.status === 'WAITING' || data.status === 'BOOKED' || data.status === 'PAYMENT_RECEIVED'
                || data.status === 'PURCHASED' || data.status === 'PREPARING_TO_PORT' ?
                <View style={{ position: 'absolute', left: rtl ? 0 : undefined, right: rtl ? undefined : 0, top: 0 }} m={3} center circleRadius={5}
                  backgroundColor="secondaryText" onPress={() => {
                    setVisibleModalDelete(true);
                  }}>
                  <Icon name="close" type="MaterialIcons" color="white" size={6.5} />
                </View> : null}
            </View>

            {data.rejectReason ? <View stretch mh={5}>
              <Text color="thirdly" bold size={6.5} mt={-1}>{I18n.t('rejectReason')}</Text>
              <Text color="secondaryText" size={6}>{data.rejectReason}</Text>
            </View> : null}

            <View stretch mh={15} btw={1} bc="#E2E2E2" mt={4} />

            {
              data.status === 'READY_TO_DELIVER' && !deliveryTypeData ?
                // data.status === 'WAITING' ?
                <View stretch mh={5} mt={4}>
                  <View stretch row onPress={data.deliveryType ? undefined : () => {
                    setDeliveryTypeS('FROM_STORE');
                  }}>
                    <View center bw={deliveryTypeS === 'FROM_STORE' ? 2 : 2} borderRadius={2} equalSize={5.5} bc={deliveryTypeS === 'FROM_STORE' ? 'primary' : '#959595'}>
                      {deliveryTypeS === 'FROM_STORE' ? <Icon name="check" type="FontAwesome5" color="primary" size={6} /> : null}
                    </View>
                    <Text ph={4} mt={-2} size={6.5} color={deliveryTypeS === 'FROM_STORE' ? 'primary' : '#959595'}>{I18n.t('recieveFromShowRoom')}</Text>
                  </View>

                  <View stretch row mt={3} onPress={data.deliveryType ? undefined : () => {
                    setDeliveryTypeS('TO_HOME');
                  }}>
                    <View center bw={deliveryTypeS === 'TO_HOME' ? 2 : 2} borderRadius={2} equalSize={5.5} bc={deliveryTypeS === 'TO_HOME' ? 'primary' : '#959595'}>
                      {deliveryTypeS === 'TO_HOME' ? <Icon name="check" type="FontAwesome5" color="primary" size={6} /> : null}
                    </View>
                    <Text ph={4} mt={-2} size={6.5} color={deliveryTypeS === 'TO_HOME' ? 'primary' : '#959595'}>{I18n.t('deliverToHome')}</Text>
                  </View>

                  {data.deliveryType ? null : <View stretch center mt={5} mb={2} pt={3} pb={4} backgroundColor="primary" elevation={2} shadowColor="primary" onPress={() => {
                    submitDeliveryType();
                  }}>
                    {loadingSetType ? <Indicator color="white" /> : <Text color="white" size={7} bold mt={-2}>{I18n.t('Send')}</Text>}
                  </View>}
                </View> : null
            }
            {/* <List
              flatlist
              backgroundColor="transparent"
              // refreshControl={props.auction}
              horizontal
              idPathInData={'id'}
              rowRenderer={(data1, index) => {
                console.log("data1 ", data1)
                return (
                  <ProductItemCart data={data1} index={index} />
                )
                // return (
                //   <ProductItemGridOrder
                //     data={data1.product}
                //     index={index}
                //     key={data1._id}
                //     quantity={data1.quantity}
                //     orderDetails={true}
                //     color={data1.color}
                //     size={data1.size === 0 ? null : data1.size}
                //     numberOfFree={data1.numberOfFree}
                //     priceAfterOffer={data1.priceAfterOffer}
                //     offer={data1.offer}
                //     price={data1.price}
                //   />
                // );
              }}
              data={data.products}
            /> */}

            <View stretch mh={4} mv={5} backgroundColor="white" row borderRadius={2}>
              <Image source={{ uri: `${API_ENDPOINT}${data.product.image}` }} equalSize={28} resizeMode="contain" />
              <View flex stretch center row>
                <View flex stretch centerY mh={3}>
                  <Text bold size={6.5}>{data.product.name}</Text>
                  <Text size={6} color="secondaryText" mt={-2}>{data.product.brand.name}</Text>
                  <Text color="secondary" size={6} bold mt={-2}>{`${priceAfterOffer} ${I18n.t("EG")}`}</Text>
                </View>
              </View>
            </View>

            <View stretch mh={15} btw={1} bc="#E2E2E2" mb={2} />
            {/* <View stretch mh={2} mt={10} backgroundColor={'white'} pb={3}>
              <View stretch center backgroundColor={'#D8D8D8'}>
                <Text size={7} mv={3} numberOfLines={1} color={'secondary'}>
                  {I18n.t('Procurement statement')}
                </Text>
              </View>
              <Text
                size={7}
                mh={4}
                numberOfLines={1}
                color={'secondary'}>{`${I18n.t('productCount')}: ${data.products.length
                  } ${data.products.length < 2 ? I18n.t('item') : I18n.t('items')
                  }`}</Text>
              <Text
                size={7}
                mh={4}
                numberOfLines={1}
                color={'secondary'}>{`${I18n.t('The amount')} : ${parseFloat(
                  data.price,
                ).toFixed(2)} ${I18n.t('EG')}`}</Text>
            </View>
            {data.promoCode ? (
              <View stretch mh={2} mt={5} backgroundColor={'white'} pb={3}>
                <Text size={7} mh={4} numberOfLines={1}>{`${I18n.t(
                  'discount',
                )} : ${data.promoCode.discount} ${data.promoCode.promoCodeType === 'RATIO' ? '%' : I18n.t('EG')
                  }`}</Text>
                <Text size={7} mh={4} numberOfLines={1}>{`${I18n.t(
                  'discount value',
                )} : ${(parseFloat(data.price).toFixed(2) *
                  data.promoCode.discount) /
                100
                  } ${I18n.t('EG')}`}</Text>
              </View>
            ) : null}
            <View stretch mh={2} mv={5} backgroundColor={'white'} pb={3}>
              <Text size={7} mh={4} numberOfLines={1}>
                {`${I18n.t('additional tax ratio')} : ${company.taxes} %`}
              </Text>
              <Text size={7} mh={4} numberOfLines={1}>
                {`${I18n.t('additional tax')} : ${parseFloat(
                  ((data.price -
                    (data.price *
                      (data.promoCode ? data.promoCode.discount : 0)) /
                    100) *
                    company.taxes) /
                  100,
                ).toFixed(2)} ${I18n.t('EG')}`}
              </Text>
              <Text size={7} mh={4} numberOfLines={1}>
                {`${I18n.t(
                  'transportPrice',
                )} : ${company.transportPrice.toFixed(2)} ${I18n.t('EG')}`}
              </Text>
              <Text
                size={7}
                mh={4}
                numberOfLines={1}
                color={'thirdly'}>{`${I18n.t('total')} : ${parseFloat(
                  data.totalPrice,
                ).toFixed(2)} ${I18n.t('EG')}`}</Text>
            </View> */}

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
                color={'primaryText'}>{`${I18n.t('totalItems')}: ${1} ${1 < 2 ? I18n.t('item1') : I18n.t('items1')
                  }`}</Text>
              <Text
                size={6.5}
                mh={4}
                numberOfLines={1} bold
                color={'primaryText'}>{`${I18n.t('The amount')} : ${parseFloat(
                  priceAfterOffer,
                ).toFixed(2)} ${I18n.t('EG')}`}</Text>
            </View>
            {data.promoCode ? (
              <View stretch mt={3} mh={4} backgroundColor={'white'} pb={3}>
                <Text size={6.5} mh={4} bold color={'primaryText'} numberOfLines={1}>{`${I18n.t(
                  'discount',
                )} : ${data.promoCode.discount} ${data.promoCode.promoCodeType === 'RATIO' ? '%' : I18n.t('EG')
                  }`}</Text>
                <Text size={6.5} mh={4} bold color={'primaryText'} numberOfLines={1}>{`${I18n.t(
                  'discount value',
                )} : ${(parseFloat(priceAfterOffer).toFixed(2) * data.promoCode.discount) / 100
                  } ${I18n.t('EG')}`}</Text>
              </View>
            ) : null}

            {data.transportationPrice ? <View
              stretch
              mh={4}
              mt={3}
              backgroundColor={'white'}
              pb={3}>
              <Text size={6.5} mh={4} bold color={'primaryText'} numberOfLines={1}>{`${I18n.t(
                'deliveryFees',
              )} : ${data.transportationPrice} ${I18n.t('EG')}`}</Text>
            </View> : null}
            <View
              stretch
              // mh={10}
              mb={10}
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
                color={'secondary'}>{`${I18n.t('total')} : ${data.totalPrice} ${I18n.t('EG')}`}</Text>
              {/* <Text color="secondaryText" mh={4} mt={-1} size={5.5}>{I18n.t('incVAT')}</Text> */}
              {renderIncExMessage()}
            </View>
          </ScrollView>
        )}
        <ModalDelete
          visible={visibleModalDelete}
          changeState={() => {
            setVisibleModalDelete(false);
          }}
          buttonText={I18n.t('Cancelling order')}
          title={I18n.t('Do you want to cancel the order')}
          onDone={() => {
            setLoading(true);
            onsubmit();
          }}
          loading={loading}
        />
      </View>
    </Wrapper>
  );
}

const mapStateToProps = (state) => {
  return {
    rtl: state.lang.rtl,
    order: state.socket.order,
    company: state.company.company,
  };
};
export default connect(mapStateToProps, { refreshList })(OrderDetails);
