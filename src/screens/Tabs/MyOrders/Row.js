/* eslint-disable react-native/no-inline-styles */
import React, {useState, useEffect} from 'react';
import {
  Text,
  View,
  Navigation,
  Icon,
  showSuccess,
  showError,
} from '../../../ui';
import {connect} from 'react-redux';
import I18n from 'react-native-i18n';
import moment from 'moment';
import {View as NativeView} from 'react-native';
import ModalDelete from '../../../components/Modal/ModalDelete';
import Indicator from '../../../ui/Indicator';
import axios from 'axios';
import {API_ENDPOINT} from '../../../configs';

function Row(props) {
  const {rtl, order} = props;
  const [data, setData] = useState(props.data);
  const [currentPosition, setCurrentPosition] = useState('');
  const [labels, setLabels] = useState([]);
  const [customStyles, setCustomStyles] = useState({});
  const [visibleModalDelete, setVisibleModalDelete] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (order.id === data.id) {
      setData(order);
    }
  }, [order, data]);

  let onsubmit = () => {
    axios
      .put(`${API_ENDPOINT}/order/${data.id}/canceled`)
      .then((res) => {
        setLoading(false);
        setData(res.data);
        setVisibleModalDelete(false);
        showSuccess(I18n.t('The order has been successfully canceled'));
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

  return (
    <View
      center
      onPress={() => {
        Navigation.push({
          name: 'OrderDetails',
          passProps: {
            data: data,
            onCancel: (data1) => {
              setData(data1);
            },
          },
        });
      }}
      p={3}
      m={3}
      stretch
      backgroundColor="white">
      <View flex stretch row spaceBetween>
        <View flex>
          <Text size={7}>{`${I18n.t('Order number')} : ${
            data.orderNumber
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
      
      <View row spaceBetween stretch centerY pt={5} mt={4} btw={1} bc="grey">
        <View>
          <Text color="secondary" size={7}>{`${I18n.t('Total items')} : ${
            data.products.length
          } ${
            data.products.length < 2 ? I18n.t('item') : I18n.t('items')
          }`}</Text>
          <Text color="thirdly" size={7}>{`${I18n.t(
            'Total amount',
          )} : ${parseFloat(data.totalPrice).toFixed(2)} ${I18n.t(
            'EG',
          )}`}</Text>
        </View>
        {data.status === 'WAITING' ? (
          <View
            backgroundColor="thirdly"
            pv={4}
            ph={6}
            onPress={() => {
              setVisibleModalDelete(true);
            }}>
            {loading ? (
              <Indicator color="white" />
            ) : (
              <Icon name="close" type="AntDesign" color="white" size={11} />
            )}
          </View>
        ) : null}
      </View>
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
  );
}

const mapStateToProps = (state) => {
  return {
    rtl: state.lang.rtl,
    order: state.socket.order,
  };
};
export default connect(mapStateToProps, {})(Row);
