/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  Navigation,
  Icon,
  showSuccess,
  showError,
} from '../../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import moment from 'moment';
import { View as NativeView } from 'react-native';
import ModalDelete from '../../../components/Modal/ModalDelete';
import Indicator from '../../../ui/Indicator';
import axios from 'axios';
import { API_ENDPOINT } from '../../../configs';

function Row(props) {
  const { rtl, order } = props;
  const [data, setData] = useState(props.data);
  const [currentPosition, setCurrentPosition] = useState('');
  const [labels, setLabels] = useState([]);
  const [customStyles, setCustomStyles] = useState({});
  const [visibleModalDelete, setVisibleModalDelete] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("ORDER ROW::: ", data);
    // Status PAINTINGS_RELEASED
    // admin said: تحت الأجراء في مركز الفحص للتجهيز لإصدار اللوحات والاستمارة
    // mobile said: تم اصدار اللوحات والاستمارة

    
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
        // showSuccess(I18n.t('The order has been successfully canceled'));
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
      mh={4}
      mv={2}
      stretch
      borderRadius={3}
      backgroundColor="white">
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
  );
}

const mapStateToProps = (state) => {
  return {
    rtl: state.lang.rtl,
    order: state.socket.order,
  };
};
export default connect(mapStateToProps, {})(Row);
