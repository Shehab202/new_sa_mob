/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Wrapper,
  ScrollView,
  Icon,
  List,
  Navigation,
  Image,
} from '../../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import Header from '../../../components/Header';
import ProductItemGrid from '../../../components/ProductItemGrid';
import ProductItem from '../../../components/ProductItem';
import { API_ENDPOINT } from '../../../configs';
import { Linking } from 'react-native';
import colors from '../../../ui/defaults/colors';

function Favorite(props) {
  const [grid, setGrid] = useState(true);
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
            <View flex stretch>
              <View stretch>
                <View row backgroundColor={colors.white} m={5} >
                  <View
                    p={5}
                    center
                    onPress={() => {
                      setGrid(false);
                    }}>
                    <Icon
                      type={'Foundation'}
                      name={'list'}
                      color={grid ? 'darkgray' : colors.primary}
                      size={10}
                    />
                  </View>
                  <View
                    p={5}
                    center
                    onPress={() => {
                      setGrid(true);
                    }}>
                    <Icon
                      type={'MaterialCommunityIcons'}
                      name={'grid-large'}
                      color={grid ? colors.primary : 'darkgray'}
                      size={10}
                    />
                  </View>
                </View>
              </View>
              <List
                flatlist
                backgroundColor="transparent"
                refreshControl={props.favList}
                columns={grid ? 2 : undefined}
                key={grid ? 'gridView' : 'listView'}
                idPathInData={'id'}
                rowRenderer={(data, index) =>
                  grid ? (
                    <ProductItemGrid
                      data={data.product}
                      fav={true}
                      removeID={data.id}
                    />
                  ) : (
                      <ProductItem
                        data={data.product}
                        fav={true}
                        removeID={data.id}
                      />
                    )
                }
                apiRequest={{
                  url: `${API_ENDPOINT}/favorites`,
                  params: {
                    user: props.user.id,
                  },
                  responseResolver: response => {
                    return {
                      data: response.data.data,
                      pageCount: response.data.pageCount,
                    };
                  },
                  onError: error => {
                    I18n.t('ui-error-happened');
                  },
                }}
                noResultsLabel={I18n.t('No product in favorite')}
              />
            </View>
          )}
      </View>
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    token: state.auth.token,
    user: state.auth.user,
    favList: state.list.favList,
    rtl: state.lang.rtl,
    company: state.company.company,
  };
};

export default connect(
  mapStateToProps,
  {},
)(Favorite);
