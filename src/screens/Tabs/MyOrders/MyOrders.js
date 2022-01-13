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

function MyOrders(props) {
  const [formDate, setFormDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [minDate, setMinDate] = useState('');
  const [orderNumber, setOrderNumber] = useState();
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
                'whatsapp://send?phone=' + props.company.whatsappNumber,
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
        <View flex stretch>
          {!props.token ? (
            <View flex stretch center>
              <View elevation={5} center ph={5} mb={5}>
                <Image
                  source={require('../../../assets/images/logo.png')}
                  width={50}
                  height={15}
                  resizeMode={'contain'}
                />
              </View>
              <Text color={'secondary'}>{I18n.t('loginFirst')}</Text>
              <Text
                color={'primary'}
                style={{ textDecorationLine: 'underline' }}
                onPress={() => {
                  Navigation.push('Login');
                }}>
                {I18n.t('Login')}
              </Text>
            </View>
          ) : (
              <View flex stretch centerX>
                <Input
                  marginHorizontal={5}
                  placeholder={`${I18n.t('orderNum')}...`}
                  stretch
                  height={7}
                  backgroundColor={'white'}
                  placeholderColor={'gray'}
                  size={6}
                  borderWidth={0}
                  eyeColor="secondary"
                  rightItems={
                    <Icon
                      name="search"
                      type="FontAwesome"
                      mh={5}
                      size={9}
                      color="gray"
                    />
                  }
                  onChange={search1 => {
                    clearTimeout(seTimer);
                    seTimer = setTimeout(() => {
                      setOrderNumber(search1);
                    }, 1000);
                  }}
                />
                <List
                  flatlist
                  backgroundColor="transparent"
                  // refreshControl={props.auction}
                  idPathInData={'id'}
                  rowRenderer={(data, index) => <Row data={data} index={index} />}
                  apiRequest={{
                    url: `${API_ENDPOINT}/order`,
                    params: {
                      user: props.user.id,
                      formDate: formDate,
                      toDate: toDate,
                      type: 'ONLINE',
                      orderNumber: orderNumber,
                    },
                    responseResolver: response => {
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
  };
};

export default connect(
  mapStateToProps,
  {},
)(MyOrders);
