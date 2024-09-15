/* eslint-disable react-native/no-inline-styles */
import React, { useEffect } from 'react';
import {
  View,
  Wrapper,
  Text,
  ScrollView,
  Navigation,
  Icon,
  List,
  Image,
  responsiveHeight,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import Row from './Row';
import Header from '../../components/Header';
import { API_ENDPOINT } from '../../configs';
import colors from '../../ui/defaults/colors';
// import {FlatList} from 'react-native';
// import {API_ENDPOINT} from '../../configs';

function AddressesList(props) {
  useEffect(() => { }, []);
  return (
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header backgroundColor="white" small title={I18n.t('Address list')} />
        <View flex stretch >
          <ScrollView flex stretch centerX pb={10} flexGrow>
            <View stretch center>
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                }}
                width={110}>
                <View flex={0.5} backgroundColor="white" stretch />
                <View flex={0.5} backgroundColor="bg" stretch />
              </View>
              <View
                mh={15}
                elevation={5}
                backgroundColor="primary"
                center
                p={4}
                stretch
                mv={5}
                onPress={() => {
                  Navigation.push('AddAddress');
                }}>
                <View row center>
                  <Icon
                    name="plus"
                    type="MaterialCommunityIcons"
                    color="white"
                    size={12}
                  />
                  <Text color="white" bold mt={-2} mh={1}>{I18n.t('Add a new address')}</Text>
                </View>
              </View>
            </View>
            <View flex stretch mh={3}>
              <List
                flatlist
                backgroundColor="transparent"
                refreshControl={props.addrList}
                idPathInData={'id'}
                rowRenderer={(data, index) => (
                  <Row
                    data={data}
                    index={index}
                    selectAddress={
                      props.selectAddress
                        ? data1 => {
                          props.selectAddress(data1);
                          Navigation.pop();
                        }
                        : null
                    }
                  />
                )}
                apiRequest={{
                  url: `${API_ENDPOINT}/address`,
                  params: { user: props.user.id },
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
                noResultListHeight={responsiveHeight(60)}
                noResultsComponent={<View stretch center>
                  <Image source={require('../../assets/images/no.png')} equalSize={8} resizeMode="stretch" />
                  <Text bold size={7} color={colors.secondaryText} >{I18n.t('You have not added any title yet')}</Text>
                </View>}
              />
            </View>
          </ScrollView>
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
    addrList: state.list.addrList,
    // cartPrice: state.cart.price,
    // cartProducts: state.cart.products,
    // cartCount: state.cart.productsCount,
  };
};

export default connect(
  mapStateToProps,
  {},
)(AddressesList);
