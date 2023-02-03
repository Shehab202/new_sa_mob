/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import { View, Wrapper, Text, List, Icon, Input } from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { getSlider } from '../../actions/slider';
import Header from '../../components/Header';
import { API_ENDPOINT } from '../../configs';
import ProductItemGrid from '../../components/ProductItemGrid';
import ProductItem from '../../components/ProductItem';
import colors from '../../ui/defaults/colors';
import ModalSendOffer from '../../components/Modal/ModalSendOffer';
import LoadMoreComp from '../../components/LoadMoreComp';
import { ResultShow } from '../../components/ResultShow';

function Search(props) {
  let { cartPrice, company } = props;
  const [grid, setGrid] = useState(false);
  const [name, setName] = useState('');
  const [minimumPurchase, setMinimumPurchase] = useState(false);
  const [notFirst, setNotFirst] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  let timeout = '';
  let seTimer = '';

  // send offer modal states
  const [modalSendOfferVisible, setModalSendOfferVisible] = useState({ visible: false, brand: null, classId: null, carType: null, model: null, phone: null, prodId: null });

  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    if (notFirst) {
      clearTimeout(timeout);
      setMinimumPurchase(true);
      timeout = setTimeout(() => {
        setMinimumPurchase(false);
      }, 1000);
    } else {
      setNotFirst(true);
    }
  }, [cartPrice]);

  return (
    <Wrapper>
      <View flex stretch centerX backgroundColor="bg">
        <Header backgroundColor="white" showCart title={I18n.t('Search')} />
        {/* {minimumPurchase && notFirst ? (
          <View stretch mh={5}>
            <View row spaceBetween stretch>
              <Text color="green" size={7}>{`${I18n.t('Minimum purchase')} ${
                company.minimumOrder
              } ${I18n.t('EG')}`}</Text>
              <Text color="thirdly">{`+ ${parseFloat(cartPrice).toFixed(
                2,
              )} ${I18n.t('EG')}`}</Text>
            </View>
            <View
              row
              spaceBetween
              stretch
              backgroundColor="#DCDCDC"
              borderRadius={10}
              mt={5}>
              <View backgroundColor="red" stretch />
              <View
                flex={
                  cartPrice > company.minimumOrder
                    ? 1
                    : cartPrice / company.minimumOrder
                }
                backgroundColor="green"
                stretch
                pv={7}
              />
            </View>
          </View>
        ) : null} */}
        <View stretch row mh={4}>
          <View
            flex={0.2}
            height={7}
            row
            backgroundColor={colors.white}
            mv={4}
          >
            <View
              flex
              row
              mv={2}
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
              flex
              row
              mv={2}
              center
              onPress={() => {
                setGrid(true);
              }}>
              <Icon
                type={'MaterialCommunityIcons'}
                name={'grid-large'}
                color={grid ? colors.thirdly : 'secondaryText'}
                size={10}
              />
            </View>
          </View>
        </View>

        <Input
          pl={8}
          marginHorizontal={4}
          placeholder={I18n.t('Search')}
          stretch
          height={7}
          marginBottom={1}
          backgroundColor={'white'}
          placeholderColor={'secondaryText'}
          size={6}
          borderWidth={0}
          borderRadius={0}
          eyeColor="secondaryText"
          rightItems={
            <Icon
              name="search"
              type="FontAwesome"
              mh={5}
              size={9}
              color="secondaryText"
            />
          }
          onChange={search1 => {
            clearTimeout(seTimer);
            seTimer = setTimeout(() => {
              setName(search1);
            }, 1000);
          }}
        />

        <ResultShow count={totalCount} mh={5} mb={4} />

        <List
          flatlist
          backgroundColor="transparent"
          columns={grid ? 2 : undefined}
          ph={4}
          key={grid ? 'gridView' : 'listView'}
          refreshControl={props.serList}
          idPathInData={'id'}
          limitData={true}
          limit={10}
          page={page}
          pagination
          footer={() => {
            if (page < pageCount) {
              return (
                <LoadMoreComp grid={grid} onPress={() => setPage(page + 1)} />
              )
            }
            else {
              return null;
            }
          }}
          rowRenderer={(data, index) =>
            grid ? (
              <ProductItemGrid data={data} cat={true} home={true} openOfferModal={(phone, brand, pClass, carType, model, prodId) => {
                setModalSendOfferVisible({ visible: true, brand: brand, classId: pClass, carType: carType, model: model, phone: phone, prodId: prodId });
              }} />
            ) : (
              <ProductItem data={data} openOfferModal={(phone, brand, pClass, carType, model, prodId) => {
                setModalSendOfferVisible({ visible: true, brand: brand, classId: pClass, carType: carType, model: model, phone: phone, prodId: prodId });
              }} />
            )
          }
          apiRequest={{
            url: `${API_ENDPOINT}/product`,
            paging: true,
            page: page,
            params: {
              userId: props.user.id,
              name: name,
              // branch: props.country.id,
              // city: props.city.id,
              // region: props.region.id,
            },
            lang: props.lang,
            responseResolver: response => {
              if (response.data) {
                setPageCount(response.data.pageCount);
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
          noResultsLabel={I18n.t('No products')}
        />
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
    user: state.auth.user,
    company: state.company.company,
    token: state.auth.token,
    rtl: state.lang.rtl,
    lang: state.lang.lang,
    serList: state.list.serList,
    cartPrice: state.cart.price,
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
  };
};

export default connect(
  mapStateToProps,
  { getSlider },
)(Search);
