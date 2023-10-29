/* eslint-disable radix */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {View, Wrapper, Text, List, Icon, Navigation} from '../../ui';
import {connect} from 'react-redux';
import I18n from 'react-native-i18n';
import {getSlider} from '../../actions/slider';
import Header from '../../components/Header';
import {API_ENDPOINT} from '../../configs';
import ProductItemGrid from '../../components/ProductItemGrid';
import ProductItem from '../../components/ProductItem';
import ModalFilter from '../../components/Modal/ModalFilter';
import ModalArrange from '../../components/Modal/ModalArrange';
import {Linking} from 'react-native';
import colors from '../../ui/defaults/colors';
import Communications from 'react-native-communications';
import {Navigation as RNN} from 'react-native-navigation';
import ModalSendOffer from '../../components/Modal/ModalSendOffer';
import LoadMoreComp from '../../components/LoadMoreComp';
import { ResultShow } from '../../components/ResultShow';

function Category(props) {
  let {cartPrice, company, token} = props;
  const [grid, setGrid] = useState(false);
  const [ModalOrderVisible, setModalOrderVisible] = useState(false);
  const [modalFilterVisible, setModalFilterVisible] = useState(false);
  const [sortByPrice, setSortByPrice] = useState(null);
  const [minimumPurchase, setMinimumPurchase] = useState(false);
  const [notFirst, setNotFirst] = useState(false);

  const [lastProducts, setLastProducts] = useState(null);
  const [topSelling, setTopSelling] = useState(null);

  const [maxPrice, setMaxPrice] = useState(300);
  const [minPrice, setMinPrice] = useState(0);

  const [type, setType] = useState(null);
  const [classId, setClassId] = useState(null);
  const [brandId, setBrandId] = useState(null);
  const [modelId, setModelId] = useState(null);
  const [strTypeId, setStrTypeId] = useState(null);
  const [status, setStatus] = useState(null);
  const [inColorId, setInColorId] = useState(null);
  const [extColorId, setExtColorId] = useState(null);
  const [cityId, setCityId] = useState(null);
  const [range, setRange] = useState({from: 70000, to: 700000, edited: false });
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  // send offer modal states
  const [modalSendOfferVisible, setModalSendOfferVisible] = useState({
    visible: false,
    brand: null,
    classId: null,
    carType: null,
    model: null,
    phone: null,
    prodId: null,
  });

  let OrderFilterVals = [
    {name: I18n.t('recently arrived'), id: 3},
    {name: I18n.t('From the least price'), id: 1},
    {name: I18n.t('From the highest price'), id: -1},
    {name: I18n.t('Best seller'), id: 2},
  ];
  let timeout = '';
  useEffect(() => {
    if (notFirst) {
      clearTimeout(timeout);
      setMinimumPurchase(true);
      timeout = setTimeout(() => {
        setMinimumPurchase(false);
      }, 5000);
    } else {
      setNotFirst(true);
    }
  }, [cartPrice]);

  return (
    <Wrapper>
      <View flex stretch centerX backgroundColor="bg">
        <Header
          backgroundColor="white"
          showSearch
          showCart
          title={props.name}
          longTitle
        />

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
          <View flex={0.2} height={7} row backgroundColor={colors.white} mv={4}>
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
          <View mh={2} stretch />
          <View flex={0.8} height={7} row backgroundColor={colors.white} mv={4}>
            <View
              flex
              row
              mv={2}
              center
              onPress={() => {
                // RNN.showModal({
                //   component: {
                //     name: 'Fliter',
                //     passProps: {
                //       title: I18n.t('Filtering'),

                //       hasSizes: props.hasSizes,
                //       onDone: (tradeMark, size, color, fromPrice, toPrice) => {
                //         setModalFilterVisible(false);
                //         setTradeMark(tradeMark.length === 0 ? [] : tradeMark);
                //         setSize(size.length === 0 ? [] : size);
                //         setColor(color.length === 0 ? [] : color);
                //         setFromPrice(fromPrice);
                //         setToPrice(toPrice);
                //       },
                //     },
                //     options: {
                //       layout: {
                //         componentBackgroundColor: 'rgba(0,0,0,0.5)',
                //       },
                //       overlay: {
                //         interceptTouchOutside: false
                //       }
                //     }
                //   }
                // });
                // setModalFilterVisible(true);
                setModalFilterVisible(true);
                // console.log("******************************")
                // Navigation.push({
                //   name: 'Fliter',
                //   passProps: {
                //     title: I18n.t('Filtering'),
                //     minPrice: minPrice,
                //     maxPrice: maxPrice,
                //     categoryId: props.parentId ? props.parentId : props.id,
                //     hasSizes: props.hasSizes,
                //     onDone: (tradeMark, size, color, fromPrice, toPrice) => {
                //       console.log('tradeMark, size, color, fromPrice, toPrice,', tradeMark, size, color, fromPrice, toPrice)
                //       setTradeMark(tradeMark.length === 0 ? [] : tradeMark);
                //       setSize(size.length === 0 ? [] : size);
                //       setColor(color.length === 0 ? [] : color);
                //       setFromPrice(fromPrice);
                //       setToPrice(toPrice);
                //     }
                //   },
                // })
              }}>
              <Icon
                type={'FontAwesome5'}
                name={'filter'}
                color={modalFilterVisible ? 'secondaryText' : 'secondaryText'}
                size={8}
              />
              <Text
                bold
                mh={2}
                color={
                  modalFilterVisible ? 'secondaryText' : 'secondaryText'
                }>{`${I18n.t('search')}`}</Text>
            </View>
            <View stretch bw={1} bc={'secondaryText'} mv={4} />
            <View
              flex
              row
              mv={2}
              center
              onPress={() => {
                setModalOrderVisible(true);
              }}>
              <Icon
                type={'FontAwesome'}
                name={'sort-amount-asc'}
                color={ModalOrderVisible ? 'secondaryText' : 'secondaryText'}
                size={8}
              />
              <Text
                bold
                mh={2}
                color={
                  ModalOrderVisible ? 'secondaryText' : 'secondaryText'
                }>{`${I18n.t('order')}`}</Text>
            </View>
          </View>
        </View>

        <ResultShow count={totalCount} mh={5} mb={4} />

        <List
          flatlist
          ph={4}
          flex
          backgroundColor="transparent"
          columns={grid ? 2 : undefined}
          key={grid ? 'gridView' : 'listView'}
          refreshControl={props.catList}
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
              <ProductItemGrid
                data={data}
                cat={true}
                home={true}
                openOfferModal={(
                  phone,
                  brand,
                  pClass,
                  carType,
                  model,
                  prodId,
                ) => {
                  setModalSendOfferVisible({
                    visible: true,
                    brand: brand,
                    classId: pClass,
                    carType: carType,
                    model: model,
                    phone: phone,
                    prodId: prodId,
                  });
                }}
              />
            ) : (
              <ProductItem
                data={data}
                cat={true}
                openOfferModal={(
                  phone,
                  brand,
                  pClass,
                  carType,
                  model,
                  prodId,
                ) => {
                  setModalSendOfferVisible({
                    visible: true,
                    brand: brand,
                    classId: pClass,
                    carType: carType,
                    model: model,
                    phone: phone,
                    prodId: prodId,
                  });
                }}
              />
            )
          }
          apiRequest={{
            url: `${API_ENDPOINT}/product/deepFilterProducts`,
            paging: true,
            page: page,
            params: {
              category: props.id,
              userId: props.user.id,
              carStatus: status,
              brand: brandId,
              classId: classId ? [classId] : [],
              carType: type,
              model: modelId ? [modelId] : [],
              structureType: strTypeId,
              sortByPriceExchange: sortByPrice,
              city: cityId,
              interiorColor: inColorId,
              exteriorColor: extColorId,
              // tradeMark: tradeMark,
              // branch: props.country.id,
              // city: props.city.id,
              // region: props.region.id,
              // color: color,
              // size: size,
              fromPriceExchange: range.edited ? range.from : undefined,
              toPriceExchange: range.edited ? range.to : undefined,
              lastProducts: lastProducts,
              topSelling: topSelling,
              // hasOffer: props.hasOffer,
            },
            responseResolver: response => {
              if (response.data?.data.length > 0) {
                const min = response.data?.data.reduce((prev, current) => {
                  return prev.price < current.price ? prev : current;
                });
                const max = response.data?.data.reduce((prev, current) => {
                  return prev.price > current.price ? prev : current;
                });
                setMaxPrice(parseInt(max.price));
                setMinPrice(parseInt(min.price));
              }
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

        <View
          style={{
            position: 'absolute',
            bottom: 10,
            right: props.rtl ? undefined : 20,
            left: props.rtl ? 20 : undefined,
            zIndex: 201,
          }}>
          {company.socialLinks.findIndex(x => x.key === 'WHATSAPP') !== -1 ? (
            <View
              circleRadius={12}
              center
              backgroundColor="#38C94C"
              elevation={4}
              onPress={() => {
                Linking.openURL(
                  'whatsapp://send?phone=' +
                    company.socialLinks.find(x => x.key === 'WHATSAPP')?.value,
                );
              }}>
              <Icon
                name="whatsapp"
                type="FontAwesome"
                size={12}
                color="white"
              />
            </View>
          ) : null}
          {company.phones && company.phones.length > 0 ? (
            <View
              mt={4}
              circleRadius={12}
              center
              backgroundColor="secondary"
              elevation={4}
              onPress={() => {
                Communications.phonecall(`${company.phones[0]}`, true);
              }}>
              <Icon name="phone" type="FontAwesome" size={11} color="white" />
            </View>
          ) : null}
        </View>
        {ModalOrderVisible ? (
          <ModalArrange
            title={I18n.t('order')}
            visible={ModalOrderVisible}
            changeState={val => {
              setModalOrderVisible(val);
            }}
            onDone={sortByPrice1 => {
              setModalOrderVisible(false);
              if (sortByPrice1 === 3) {
                setLastProducts(true);
                setTopSelling(null);
                setSortByPrice(null);
              } else if (sortByPrice1 === 2) {
                setLastProducts(null);
                setTopSelling(true);
                setSortByPrice(null);
              } else if (sortByPrice1 === 1) {
                setLastProducts(null);
                setTopSelling(null);
                setSortByPrice(1);
              } else if (sortByPrice1 === -1) {
                setLastProducts(null);
                setTopSelling(null);
                setSortByPrice(-1);
              } else {
                setLastProducts(null);
                setTopSelling(null);
                setSortByPrice(null);
              }
            }}
            filterObjects={OrderFilterVals}
          />
        ) : null}

        {/* {modalFilterVisible ? ( */}
          <ModalFilter
            visible={modalFilterVisible}
            changeState={val => {
              setModalFilterVisible(val);
            }}
            onDone={(
              type,
              brandId,
              classId,
              strTypeId,
              status,
              extColorId,
              inColorId,
              cityId,
              range,
              modelId,
            ) => {
              if (type) {
                setType(type.id);
              } else if (!type) {
                setType(null);
              }
              if (brandId) {
                setBrandId(brandId.id);
              } else if (!brandId) {
                setBrandId(null);
              }
              if (classId) {
                setClassId(classId.id);
              } else if (!classId) {
                setClassId(null);
              }
              if (strTypeId) {
                setStrTypeId(strTypeId.id);
              } else if (!strTypeId) {
                setStrTypeId(null);
              }
              if (status) {
                setStatus(status.id);
              } else if (!status) {
                setStatus(null);
              }
              if (extColorId) {
                setExtColorId(extColorId.id);
              } else if (!extColorId) {
                setExtColorId(null);
              }
              if (inColorId) {
                setInColorId(inColorId.id);
              } else if (!inColorId) {
                setInColorId(null);
              }
              if (cityId) {
                setCityId(cityId.id);
              } else if (!cityId) {
                setCityId(null);
              }
              if (range && range.from && range.to) {
                setRange(range);
              }
              if (modelId) {
                setModelId(modelId.id);
              } else if (!modelId) {
                setModelId(null);
              }
              setModalFilterVisible(false);
            }}
          />
        {/* ) : null} */}
        {modalSendOfferVisible.visible ? (
          <ModalSendOffer
            visible={modalSendOfferVisible.visible}
            brand={modalSendOfferVisible.brand}
            classId={modalSendOfferVisible.classId}
            carType={modalSendOfferVisible.carType}
            model={modalSendOfferVisible.model}
            phone={modalSendOfferVisible.phone}
            prodId={modalSendOfferVisible.prodId}
            changeState={() => {
              setModalSendOfferVisible({
                visible: false,
                brand: null,
                classId: null,
                carType: null,
                model: null,
                phone: null,
                prodId: null,
              });
            }}
            onDone={() => {
              setModalSendOfferVisible({
                visible: false,
                brand: null,
                classId: null,
                carType: null,
                model: null,
                phone: null,
                prodId: null,
              });
            }}
          />
        ) : null}
      </View>
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    user: state.auth.user,
    company: state.company.company,
    token: state.auth.token,
    rtl: state.lang.rtl,
    catList: state.list.catList,
    cartPrice: state.cart.price,
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
  };
};

export default connect(mapStateToProps, {getSlider})(Category);
