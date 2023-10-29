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
import ModalSendOffer from '../../../components/Modal/ModalSendOffer';
import { ResultShow } from '../../../components/ResultShow';

function Favorite(props) {
  const [grid, setGrid] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  // send offer modal states
  const [modalSendOfferVisible, setModalSendOfferVisible] = useState({ visible: false, brand: null, classId: null, carType: null, model: null, phone: null, prodId: null });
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
          <View flex stretch>
            <View stretch>
              <View row backgroundColor={colors.white} mt={4} mb={1} ph={3} mh={4}>
                <View
                  pv={4}
                  ph={3}
                  center
                  onPress={() => {
                    setGrid(false);
                  }}>
                  <Icon
                    type={'Foundation'}
                    name={'list'}
                    color={grid ? 'secondaryText' : colors.thirdly}
                    size={11}
                  />
                </View>
                <View
                  pv={4}
                  ph={3}
                  center
                  onPress={() => {
                    setGrid(true);
                  }}>
                  <Icon
                    type={'MaterialCommunityIcons'}
                    name={'grid-large'}
                    color={grid ? colors.thirdly : 'secondaryText'}
                    size={11}
                  />
                </View>
              </View>
            </View>

            {totalCount && totalCount > 0 ? <ResultShow count={totalCount} mh={4} mb={2} /> : null}
            <List
              flatlist
              backgroundColor="transparent"
              refreshControl={props.favList}
              pt={1}
              columns={grid ? 2 : undefined}
              key={grid ? 'gridView' : 'listView'}
              idPathInData={'id'}
              rowRenderer={(data, index) =>
                grid ? (
                  <ProductItemGrid
                    data={data.product}
                    id={data.id ? data.id : data._id}
                    fav={true} inFav={true}
                    openOfferModal={(phone, brand, pClass, carType, model, prodId) => {
                      setModalSendOfferVisible({ visible: true, brand: brand, classId: pClass, carType: carType, model: model, phone: phone, prodId: prodId });
                    }}
                  />
                ) : (
                  <ProductItem
                    data={data.product}
                    fav={true}
                    id={data.id ? data.id : data._id} inFav={true}
                    openOfferModal={(phone, brand, pClass, carType, model, prodId) => {
                      setModalSendOfferVisible({ visible: true, brand: brand, classId: pClass, carType: carType, model: model, phone: phone, prodId: prodId });
                    }}
                  />
                )
              }
              apiRequest={{
                url: `${API_ENDPOINT}/favorites`,
                params: {
                  user: props.user.id,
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
                onError: error => {
                  I18n.t('ui-error-happened');
                },
              }}
              noResultsLabel={I18n.t('No product in favorite')}
            />
          </View>
        )}
      </View>
      <ModalSendOffer
        visible={modalSendOfferVisible.visible}
        brand={modalSendOfferVisible.brand}
        classId={modalSendOfferVisible.classId}
        carType={modalSendOfferVisible.carType}
        model={modalSendOfferVisible.model}
        phone={modalSendOfferVisible.phone}
        prodId={modalSendOfferVisible.prodId}
        changeState={() => {
          setModalSendOfferVisible({ visible: false, brand: null, classId: null, carType: null, model: null, phone: null, prodId: null });
        }}
        onDone={() => {
          setModalSendOfferVisible({ visible: false, brand: null, classId: null, carType: null, model: null, phone: null, prodId: null });
        }}
      />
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
