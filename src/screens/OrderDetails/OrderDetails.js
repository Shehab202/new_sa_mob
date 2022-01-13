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
import ProductItemGridOrder from '../../components/ProductItemGridOrder';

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
        showSuccess(I18n.t('The order has been successfully canceled'));
      })
      .catch((error1) => {
        setLoading(false);
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else {
          showError(error1.response.data.errors);
        }
      });
  };

  return (
    <Wrapper loading={loading}>
      <View flex stretch backgroundColor="bg">
        <Header
          backgroundColor="white"
          size={7}
          title={`${I18n.t('Order number')}: ${data.orderNumber ? data.orderNumber : ''
            }`}
        />
        {loadingData || error ? (
          <View flex stretch center>
            {loadingData ? (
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
                  <View flex={0.5} backgroundColor="bg" stretch />
                </View>
                <View center p={5} mv={5} mh={2} stretch elevation={3}>
                  <View stretch row spaceBetween>
                    <View flex>
                      <Text size={7}>{`${I18n.t('Order number')} : ${data.orderNumber
                        }`}</Text>
                    </View>
                    <View row>
                      <Icon
                        name="calendar-month-outline"
                        type="MaterialCommunityIcons"
                        color="secondary"
                        size={7}
                      />
                      <Text size={7} ml={2}>
                        {moment(data.createdAt).format('DD-MM-YYYY')}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <View stretch mh={2} btw={1} bbw={1} bc="#DCDCDC" pv={5}>
                <Text color="secondary" size={7} mb={5}>
                  {`${I18n.t('Total items')} :  `}
                  <Text size={7} color={colors.primary}>{`${data.products.length
                    } ${I18n.t('items')}`}</Text>
                </Text>
                <List
                  flatlist
                  backgroundColor="transparent"
                  // refreshControl={props.auction}
                  horizontal
                  idPathInData={'id'}
                  rowRenderer={(data1, index) => {
                    console.log("data1 ",data1)
                    return (
                      <ProductItemGridOrder
                        data={data1.product}
                        index={index}
                        key={data1._id}
                        quantity={data1.quantity}
                        orderDetails={true}
                        color={data1.color}
                        size={data1.size === 0 ? null : data1.size}
                        numberOfFree={data1.numberOfFree}
                        priceAfterOffer={data1.priceAfterOffer}
                        offer={data1.offer}
                        price={data1.price}
                      />
                    );
                  }}
                  data={data.products}
                />
              </View>
              <View stretch mh={2} mt={10} backgroundColor={'white'} pb={3}>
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
              </View>
              {data.status === 'WAITING' ? (
                <Button
                  title={I18n.t('Cancelling order')}
                  stretch
                  m={10}
                  mt={0}
                  backgroundColor="thirdly"
                  onPress={
                    loading
                      ? null
                      : () => {
                        setVisibleModalDelete(true);
                      }
                  }
                  processing={loading}
                />
              ) : null}
            </ScrollView>
          )}
        <ModalDelete
          visible={visibleModalDelete}
          changeState={() => {
            setVisibleModalDelete(false);
          }}
          title={I18n.t('Do you want to cancel the order')}
          noImage={true}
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
export default connect(mapStateToProps, {})(OrderDetails);
