/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
  View,
  Wrapper,
  Icon,
  ScrollView,
  List,
  DatePicker,
  Text,
  Image,
  Navigation,
  Input,
} from '../../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import Row from './Row';
import Header from '../../../components/Header';
import { API_ENDPOINT } from '../../../configs';
import moment from 'moment';
import { Linking } from 'react-native';
import { ResultShow } from '../../../components/ResultShow';

function MyOrders(props) {
  const [formDate, setFormDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [minDate, setMinDate] = useState('');
  const [orderNumber, setOrderNumber] = useState();
  const [totalCount, setTotalCount] = useState(0);
  let seTimer = '';

  useEffect(() => { }, []);

  return (
    // stopWave
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header
          homeImage
          backgroundColor="white"
          hideBack
          showMenu
          showSearch
          showCart
        />
        <View flex stretch>
          {!props.token ? (
            <View flex stretch center>
              <View center ph={5} mb={5}>
                <Image
                  source={require('../../../assets/images/logo.png')}
                  width={50}
                  height={15}
                  resizeMode={'contain'}
                />
              </View>
              <Text color={'secondaryText'}>{I18n.t('loginFirst')}</Text>
              <Text
                color={'primaryText'}
                style={{ textDecorationLine: 'underline' }}
                onPress={() => {
                  Navigation.push('Login');
                }}>
                {I18n.t('Login')}
              </Text>
            </View>
          ) : (
              <View flex stretch centerX>
                {totalCount && totalCount > 0 ? <ResultShow count={totalCount} mh={4} mt={2} /> : null}
                <List
                  flatlist
                  backgroundColor="transparent"
                  pt={4}
                  refreshControl={props.orders}
                  idPathInData={'id'}
                  rowRenderer={(data, index) => <Row data={data} index={index} />}
                  apiRequest={{
                    url: `${API_ENDPOINT}/order`,
                    params: {
                      user: props.user.id,
                      // formDate: formDate,
                      // toDate: toDate,
                      // type: 'ONLINE',
                      // orderNumber: orderNumber,
                    },
                    responseResolver: response => {
                      if (response.data) {
                        setTotalCount(response.data.totalCount);
                      }
                      return {
                        data: response.data.data,
                        pageCount: response.data.pageCount,
                      };
                    },
                    onError: () => {
                      I18n.t('ui-error-happened');
                    },
                  }}
                  noResultsLabel={I18n.t('You have no order')}
                />
              </View>
            )}
        </View>
      </View>
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    user: state.auth.user,
    token: state.auth.token,
    rtl: state.lang.rtl,
    company: state.company.company,
    orders: state.list.orders
  };
};

export default connect(
  mapStateToProps,
  {},
)(MyOrders);
