/* eslint-disable radix */
/* eslint-disable no-shadow */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Wrapper,
  Text,
  Swiper,
  responsiveHeight,
  responsiveWidth,
  ScrollView,
  List,
  Icon,
  StarRating,
  showInfo,
  Navigation,
  Button,
  SoundEffect,
  showSuccess,
  showError,
} from '../../ui';
import { connect, useSelector } from 'react-redux';
import I18n from 'react-native-i18n';
import ModalLogin from '../../components/Modal/ModalLogin';
import Header from '../../components/Header';
import { API_ENDPOINT } from '../../configs';
import ProductItemGrid from '../../components/ProductItemGrid';
import axios from 'axios';
import Indicator from '../../ui/Indicator';
import { modifyCart } from '../../actions/cart';
import { Favourite } from '../../components/Favourite';
import ModalRate from './ModalRate';
import Share from 'react-native-share';
import RNFetchBlob from 'react-native-fetch-blob';
import colors from '../../ui/defaults/colors';
import { Linking, Switch } from 'react-native';
import { isInCart } from '../../actions/cart';
import RNSwiper from 'react-native-swiper';
import { FlatList } from 'react-native';
import GetOneFree from '../../components/Modal/GetOneFree';
import { useQuery, useQueryClient } from 'react-query';
import { refreshList } from '../../actions/list';
import ModalSendOffer from '../../components/Modal/ModalSendOffer';
import Row from './VideoRow';
import ModalWarning from '../../components/Modal/ModalWarning';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import { ImageViewer } from '../../ui';
import { calculatePrice } from '../../ui/utils/calculatePrice';

function productDetails(props) {
  const { id, user, token, rtl, cartProducts, modifyCart } = props;

  const { data, isLoading, isFetching, error } = useQuery(
    ['getProduct', id],
    () => fetch(id),
  );
  const queryClient = useQueryClient();

  const [fav, setFav] = useState(data ? data.favorite : false);
  const [loadingFav, setLoadingFav] = useState(false);
  const [modalLoginVisible, setModalLoginVisible] = useState(false);
  const [modalSendOfferVisible, setModalSendOfferVisible] = useState({
    visible: false,
    brand: null,
    classId: null,
    carType: null,
    model: null,
    phone: null,
    prodId: null,
  });
  const [tab, setTab] = useState('warranty');
  const [count, setCount] = useState(0);
  const [loadingShare, setLoadingShare] = useState(false);
  const [shareOptions, setShareOptions] = useState({});
  const [modalWarningVisible, setModalWarningVisible] = useState(false);
  const [modalExistCartVisible, setModalExistCartVisible] = useState(false);
  const [subscription, setSubscription] = useState(false);
  const [loadingSub, setLoadingSub] = useState(false);
  const [imageViewerVisible, setImageViewerVisible] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const [priceAfterOffer, setPriceAfterOffer] = useState(0);

  const imageViewerRef = useRef();

  useEffect(() => {
    let index = cartProducts.findIndex(x => x.id === id);
    if (index !== -1) {
      setCount(cartProducts[index].quantity);
    } else {
      setCount(0);
    }
  }, [data, cartProducts]);

  async function fetch(id) {
    try {
      let response = await axios.get(
        `${API_ENDPOINT}/product/${id}${user.id ? `?userId=${user.id}` : ''}`,
      );
      console.log('RESPONSE DATA::: ', response.data);
      let _data = response.data[0] ? response.data[0] : response.data;
      let prices = calculatePrice(_data, props.company);
      if (prices[0] === 0 && prices[1] === 0) {
        prices[0] = _data.price; prices[1] = _data.priceAfterOffer;
      }
      setTotalPrice(prices[0]);
      setPriceAfterOffer(prices[1]);
      incViews();
      let link1 = `https://syartak/share?id=${id}`;
      const link = await dynamicLinks().buildShortLink(
        {
          link: link1,
          // domainUriPrefix is created in your Firebase console
          domainUriPrefix: 'https://syartak.page.link',
          android: {
            packageName: 'com.syartak',
          },
          ios: {
            bundleId: 'org.ots.syartak',
            appStoreId: '1626728467',
          },
        },
        'SHORT',
      );
      setShareOptions({
        title: '',
        message:
          I18n.t('orderYourCar') +
          ' - ' +
          `${_data.name}` +
          ' - ' +
          I18n.t('model') +
          ` "${_data.model.name}"` +
          '\n' +
          I18n.t('thePrice') +
          ` ${prices[1]} ${I18n.t('EG')} ` +
          I18n.t('through1') +
          '\n' + link,
        url: '',
        subject: 'Share Link',
      });
      if (user.id) {
        setFav(_data.favorite);
        setSubscription(_data.subscription);
        return _data;
      }
      setFav(_data.favorite);
      return _data;
    } catch (error) {
      console.log("Error::: ", error);
      throw new Error(error);
    }
  }

  let incViews = () => {
    console.log('INCREASING VIEWS::: ');
    axios.put(`${API_ENDPOINT}/product/${id}/increaseViews`);
  };

  let addRemoveFav = () => {
    setLoadingFav(true);
    if (fav) {
      axios
        .delete(`${API_ENDPOINT}/favorites`, { data: { product: data.id ? data.id : data._id } })
        .then(res => {
          setLoadingFav(false);
          showSuccess(I18n.t('Done remove to favorite successfully'));
          setFav(false);
          props.refreshList([
            'favList',
            'second',
            'first',
            'serList',
            'catList',
          ]);
        })
        .catch(error => {
          console.log('ERROR::: ', error);
          setLoadingFav(false);
          if (!error.response) {
            showError(I18n.t('ui-networkConnectionError'));
            return;
          } else if (Array.isArray(error.response.data.errors)) {
            showError(error.response.data.errors[0].msg);
          } else {
            showError(error.response.data.errors);
          }
        });
    } else {
      axios
        .post(`${API_ENDPOINT}/favorites`, { product: data.id ? data.id : data._id })
        .then(res => {
          setLoadingFav(false);
          setFav(res.data.favorite);
          props.refreshList([
            'favList',
            'second',
            'first',
            'serList',
            'catList',
          ]);
          showSuccess(I18n.t('Done add to favorite successfully'));
        })
        .catch(error => {
          console.log('ERROR::: ', error);
          setLoadingFav(false);
          if (!error.response) {
            showError(I18n.t('ui-networkConnectionError'));
            return;
          } else if (Array.isArray(error.response.data.errors)) {
            showError(error.response.data.errors[0].msg);
          } else {
            showError(error.response.data.errors);
          }
        });
    }
  };

  let subscribe = (val) => {
    if (!token) {
      setModalLoginVisible(true);
      return;
    }
    setLoadingSub(true);
    if (subscription) {
      axios.delete(`${API_ENDPOINT}/subscription`, {
        data: {
          product: data.id ? data.id : data._id,
        }
      }).then(res => {
        setSubscription(false);
        showSuccess(I18n.t('doneSuccess'));
        setLoadingSub(false);
        props.refreshList([
          'favList',
          'second',
          'first',
          'serList',
          'catList',
          'subList',
        ]);
      }).catch(error => {
        console.log("ERROR::: ", error);
        setLoadingSub(false);
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (Array.isArray(error.response.data.errors)) {
          showError(error.response.data.errors[0].msg);
        } else {
          showError(error.response.data.errors);
        }
      })
    }
    else {
      axios.post(`${API_ENDPOINT}/subscription`, { user: user.id, product: data.id ? data.id : data._id }).then(res => {
        setSubscription(true);
        showSuccess(I18n.t('doneSuccess'));
        setLoadingSub(false);
        props.refreshList([
          'favList',
          'second',
          'first',
          'serList',
          'catList',
        ]);
      }).catch(error => {
        console.log("ERROR::: ", error);
        setLoadingSub(false);
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (Array.isArray(error.response.data.errors)) {
          showError(error.response.data.errors[0].msg);
        } else {
          showError(error.response.data.errors);
        }
      })
    }
  }

  let share = async () => {
    setLoadingShare(true);
    let filePath = null;
    const configOptions = { fileCache: true };
    RNFetchBlob.config(configOptions)
      .fetch('GET', `${API_ENDPOINT}${data.image}`)
      .then(resp => {
        setLoadingShare(false);
        filePath = resp.path();
        RNFetchBlob.fs
          .readFile(filePath, 'base64')
          .then(async newData => {
            let base64Data = `data:image/png;base64,` + newData;
            await Share.open({
              ...shareOptions,
              url: base64Data,
            }).catch(error => {
              // user didn't share
              console.log("SHARE ERROR::: ", error);
            });
          })
          .catch(error => {
            setLoadingShare(false);
          });
      })
      .catch(error => {
        setLoadingShare(false);
      });
  };

  let modifyQuantity = () => {
    let index = cartProducts.findIndex(x => x.id === id);
    let prods = cartProducts.slice();
    if (index === -1) {
      if (cartProducts.length > 0) {
        setModalExistCartVisible(true);
        return;
      } else {
        prods.push({
          id: id,
          product: data,
          quantity: 1,
          price: priceAfterOffer * 1,
        });
        if (
          data.category.type === 'CARS_FOR_SALE' ||
          data.category.type === 'CARS_FOR_IMPORT'
        ) {
          Navigation.push('CartProducts');
        }
      }
    } else {
      prods.splice(index, 1);
    }
    modifyCart(prods, 0);
  };

  let renderFav = () => {
    return (
      <View
        center
        onPress={() => {
          if (!token) {
            setModalLoginVisible(true);
          } else {
            addRemoveFav();
          }
        }}>
        {loadingFav ? <Indicator /> : null}
        {loadingFav ? null : fav ? (
          <Icon name="heart" type="FontAwesome" color="thirdly" size={9} />
        ) : (
          <Icon
            name="heart-o"
            type="FontAwesome"
            color="secondaryText"
            size={9}
          />
        )}
      </View>
    );
  };

  let renderIncExMessage = () => {
    // return (
    //   <View row stretch mt={-2}>
    //     <Text color="primaryText" size={5}>{I18n.t('included')}</Text>
    //     {data.category.included && data.category.included.map((item, index) => (
    //       <Text color="primaryText" size={5}>{` ${I18n.t(`${item}`)} ${data.category.included.length - 1 === index ? '' : I18n.t('and')}`}</Text>
    //     ))}
    //     {data.category.excluded && data.category.excluded.length > 0 ? <Text color="primaryText" size={5}>{I18n.t('except')}</Text> : null}
    //     {data.category.excluded && data.category.excluded.map((item, index) => (
    //       <Text color="primaryText" size={5}>{` ${I18n.t(`${item}`)} ${data.category.excluded.length - 1 === index ? '' : I18n.t('and')}`}</Text>
    //     ))}
    //   </View>
    // );
    return (
      <View stretch>
        {data.includingTaxesAndPlatesExceptInsurance ? (
          <Text color="primaryText" size={5} numberOfLines={1} mt={-1}>
            {I18n.t('incTaxAndPlateExInsurance')}
          </Text>
        ) : null}
        {data.includingTransferAndOwnershipExceptInsurance ? (
          <Text color="primaryText" size={5} numberOfLines={1} mt={-1}>
            {I18n.t('incTransferAndOwnerExInsurance')}
          </Text>
        ) : null}
        {data.includingAndExceptCustomsAndTaxes ? (
          <Text color="primaryText" size={5} numberOfLines={1} mt={-1}>
            {I18n.t('incAndExCustomsAndTaxes')}
          </Text>
        ) : null}
      </View>
    );
  };

  let renderButton = () => {
    if (data.category.sendOffers) {
      return (
        // <View
        //   ph={4}
        //   pv={1}
        //   mt={1}
        //   backgroundColor="secondary"
        //   center
        //   borderRadius={8}
        //   onPress={() => {
        //     setModalSendOfferVisible({
        //       visible: true,
        //       brand: data.brand.id,
        //       classId: data.class.id,
        //       carType: data.carType.id,
        //       model: data.model.id,
        //       phone: user.phone,
        //       prodId: data.id,
        //     });
        //   }}>
        //   <Text size={5} color="white" mt={-2}>
        //     {I18n.t('sendOtherOffers')}
        //   </Text>
        // </View>
        <View row stretch centerY>
          <Text color="secondary" size={6} mh={2}>{I18n.t('subOffers')}</Text>
          <Switch value={subscription} onChange={(val) => subscribe(val)} style={{ alignSelf: 'center', justifyContent: 'center' }}
            trackColor={{ false: "#767577", true: colors.secondary }} />
          {loadingSub ? <View style={{ position: 'absolute', flex: 1, zIndex: 201, backgroundColor: 'rgba(255,255,255,0.7)' }} center flex>
            <Indicator />
          </View> : null}
        </View>
      );
    }
  };

  let renderOffer = () => {
    if (data.offer) {
      return (
        <View
          style={{
            position: 'absolute',
            top: 1,
            right: rtl ? undefined : 10,
            left: rtl ? 10 : undefined,
            zIndex: 201,
          }}
          backgroundColor="thirdly"
          center
          borderRadius={10}
          ph={5}
          pv={2}
          m={1}>
          <Text
            color="white"
            size={5.5}
            bold
            pb={1}
            mt={-1}>{`${data.offer}%`}</Text>
        </View>
      );
    }
  };

  let renderState = () => {
    if (data.status !== 'NEW') {
      return (
        <View
          style={{
            position: 'absolute',
            bottom: 6,
            right: rtl ? undefined : 15,
            left: rtl ? 15 : undefined,
            zIndex: 201,
          }}
          backgroundColor="thirdly"
          center
          borderRadius={8}
          ph={6}
          m={1}>
          <Text color="white" size={5.5} pb={1} mt={-1} bold>
            {data.status === 'SOLD' ? I18n.t('sold') : I18n.t('reserved')}
          </Text>
        </View>
      );
    }
  };

  let renderBasicData = () => {
    return (
      <View mh={4} stretch>
        <View row stretch spaceBetween>
          <Text color="primaryText" bold size={7} mt={-2}>
            {data.name}
          </Text>
          {renderFav()}
        </View>
        <Text color="secondaryText" size={6.5} mt={-2}>
          {data.brand.name}
        </Text>
        <Text color="secondary" size={6.5} bold mt={-2}>{`${priceAfterOffer
          } ${I18n.t('EG')}`}</Text>
        {renderIncExMessage()}
        <View stretch row spaceBetween>
          <View flex stretch>
            <Text color="secondaryText" size={5.5} mt={-2}>{`${I18n.t(
              'adNo',
            )}: ${data.advNumber}`}</Text>
            <Text color="secondaryText" mt={-2} size={5}>{`${I18n.t(
              'viewsCount',
            )}: ${data.numberOfViews}`}</Text>
          </View>
          {renderButton()}
        </View>
        <View mt={3} btw={1} bc="#E2E2E2" mb={2} stretch mh={1} />
      </View>
    );
  };

  let renderCarDetails = () => {
    return (
      <View stretch mh={4} mb={3} mt={1}>
        <View stretch row spaceBetween>
          <Text bold size={6} mt={-2}>
            {I18n.t('brand')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.brand.name === 'object' ? rtl ? data.brand.name.ar : data.brand.name.en : data.brand.name}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('carType')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.class.name === 'object' ? rtl ? data.class.name.ar : data.class.name.en : data.class.name}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('class')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.carType.name === 'object' ? rtl ? data.carType.name.ar : data.carType.name.en : data.carType.name}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('model')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.model.name === 'object' ? rtl ? data.model.name.ar : data.model.name.en : data.model.name}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('structureType')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.structureType.name === 'object' ? rtl ? data.structureType.name.ar : data.structureType.name.en : data.structureType.name}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('status')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {data.carStatus === 'NEW' ? I18n.t('new') : I18n.t('used')}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('speedometer')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.counter === 'object' ? rtl ? data.counter.ar : data.counter.en : data.counter}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('fuelType')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.fuelType === 'object' ? rtl ? data.fuelType.ar : data.fuelType.en : data.fuelType}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('cylinders')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {data.cylindersNumber}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('transmission')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.transmission === 'object' ? rtl ? data.transmission.ar : data.transmission.en : data.transmission}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('inColor')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.interiorColor.name === 'object' ? rtl ? data.interiorColor.name.ar : data.interiorColor.name.en : data.interiorColor.name}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('extColor')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.exteriorColor.name === 'object' ? rtl ? data.exteriorColor.name.ar : data.exteriorColor.name.en : data.exteriorColor.name}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('camera')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {data.cameraType ? I18n.t(`${data.cameraType}`) : I18n.t('na')}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('sunroof')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {data.sunroof ? I18n.t(`${data.sunroof}`) : I18n.t('na')}
          </Text>
        </View>
        <View stretch row spaceBetween mt={2}>
          <Text bold size={6} mt={-2}>
            {I18n.t('carLocation')}
          </Text>
          <Text bold size={6} color="secondaryText" mt={-2}>
            {typeof data.city.name === 'object' ? rtl ? data.city.name.ar : data.city.name.en : data.city.name}
          </Text>
        </View>
        {data.supplyPeriod ? (
          <View stretch row spaceBetween mt={2}>
            <Text bold size={6} mt={-2}>
              {I18n.t('carImportTime')}
            </Text>
            <Text bold size={6} color="secondaryText" mt={-2}>
              {typeof data.supplyPeriod === 'object' ? rtl ? data.supplyPeriod.ar : data.supplyPeriod.en : data.supplyPeriod}
            </Text>
          </View>
        ) : null}
        {data.insurancePeriod ? (
          <View stretch row spaceBetween mt={2}>
            <Text bold size={6} mt={-2}>
              {I18n.t('carWarranty')}
            </Text>
            <Text bold size={6} color="secondaryText" mt={-2}>
              {typeof data.insurancePeriod === 'object' ? rtl ? data.insurancePeriod.ar : data.insurancePeriod.en : data.insurancePeriod}
            </Text>
          </View>
        ) : null}
      </View>
    );
  };

  let renderAdditional = () => {
    return (
      <>
        <View stretch btw={1} bc="#E2E2E2" mh={5} />
        <View stretch row mh={5} pt={2}>
          <View
            flex={rtl ? 0.35 : 0.45}
            stretch
            onPress={() => {
              setTab('warranty');
            }}>
            <Text
              color={tab === 'warranty' ? 'thirdly' : 'secondaryText'}
              size={6.5}
              bold>
              {I18n.t('warrantyCoverage')}
            </Text>
          </View>
          <View
            flex={rtl ? 0.65 : 0.6}
            ml={rtl ? 0 : 3}
            stretch
            onPress={() => {
              setTab('specs');
            }}>
            <Text
              color={tab === 'specs' ? 'thirdly' : 'secondaryText'}
              size={6.5}
              bold>
              {I18n.t('additionalSpecs')}
            </Text>
          </View>
        </View>

        <View stretch row mh={5} pt={3}>
          <View flex={rtl ? 0.35 : 0.45} stretch>
            <View
              backgroundColor={tab === 'warranty' ? 'thirdly' : 'transparent'}
              stretch
              height={0.3}
              mr={20}
              ml={6}
            />
          </View>
          <View flex={rtl ? 0.65 : 0.6} stretch>
            <View
              backgroundColor={tab === 'specs' ? 'thirdly' : 'transparent'}
              stretch
              height={0.3}
              mr={50}
              ml={10}
            />
          </View>
        </View>
        <View stretch btw={1} bc="#E2E2E2" mh={5} />
      </>
    );
  };

  let renderAdditionalText = () => {
    if (tab === 'specs') {
      return (
        <View
          mh={5}
          stretch
          pv={3}
          onPress={data.additionalSpecifications &&
            data.additionalSpecifications.length > 0
            && data.additionalSpecifications[0] ? () => {
              Navigation.push({
                name: 'AdditionalDetails',
                passProps: {
                  title: I18n.t('additionalSpecs'),
                  details: data.additionalSpecifications,
                  type: 'specs',
                },
              });
            } : null}>
          <Text color="secondaryText" size={6} numberOfLines={4} mt={-2}>
            {data.additionalSpecifications &&
              data.additionalSpecifications.length > 0
              && data.additionalSpecifications[0] ? typeof data.additionalSpecifications[0].name === 'object' ?
              rtl ? data.additionalSpecifications[0].name.ar : data.additionalSpecifications[0].name.en : data.additionalSpecifications[0].name
              : I18n.t('NA')}
          </Text>
          {data.additionalSpecifications &&
            data.additionalSpecifications.length > 1 && data.additionalSpecifications[0] ? (
            <Text color="secondaryText" size={6} numberOfLines={4} mt={-2}>
              {typeof data.additionalSpecifications[1].name === 'object' ? rtl ? data.additionalSpecifications[1].name.ar : data.additionalSpecifications[1].name.en : data.additionalSpecifications[1].name}
            </Text>
          ) : null}
          {data.additionalSpecifications &&
            data.additionalSpecifications.length > 2 ? (
            <Text color="secondary" size={6}>{`${I18n.t('showAll')}...`}</Text>
          ) : null}
        </View>
      );
    } else {
      return (
        <View
          mh={5}
          stretch
          pv={3}
          onPress={() => {
            Navigation.push({
              name: 'AdditionalDetails',
              passProps: {
                title: I18n.t('warrantyCoverage'),
                details: data.warrantyCoverage,
                type: 'warranty',
              },
            });
          }}>
          <Text color="primary" size={6} numberOfLines={4}>
            {data.warrantyCoverage && data.warrantyCoverage.length > 0
              && data.warrantyCoverage[0] ? typeof data.warrantyCoverage[0].title === 'object' ?
              rtl ? data.warrantyCoverage[0].title.ar : data.warrantyCoverage[0].title.en : data.warrantyCoverage[0].title
              : I18n.t('NA')}
          </Text>
          {data.warrantyCoverage && data.warrantyCoverage.length > 0 && data.warrantyCoverage[0] && data.warrantyCoverage[0].description.length > 0 ? (
            <View stretch mt={2}>
              <Text color="secondaryText" size={6} numberOfLines={4} mt={-2}>
                {typeof data.warrantyCoverage[0].description[0] === 'object' ? rtl ? data.warrantyCoverage[0].description[0].ar : data.warrantyCoverage[0].description[0].en : data.warrantyCoverage[0].description[0]}
              </Text>
              {data.warrantyCoverage[0].description.length > 1 ? <Text color="secondaryText" size={6} mt={-2}>
                {typeof data.warrantyCoverage[0].description[1] === 'object' ? rtl ? data.warrantyCoverage[0].description[1].ar : data.warrantyCoverage[0].description[1].en : data.warrantyCoverage[0].description[1]}
              </Text> : null}
            </View>
          ) : null}
          {data.warrantyCoverage && data.warrantyCoverage.length > 0 && data.warrantyCoverage[0] && data.warrantyCoverage[0].description.length > 0 ? (
            <Text color="secondary" size={6}>{`${I18n.t('showAll')}...`}</Text>
          ) : null}
        </View>
      );
    }
  };

  let renderVideos = () => {
    if (data.videos && data.videos.length > 0) {
      return (
        <>
          <View stretch btw={1} bc="#E2E2E2" mh={5} />
          <View stretch mh={4} mt={2}>
            <Text color="thirdly" size={7} bold mt={-2}>
              {I18n.t('videos')}
            </Text>
            <List
              flatlist
              flex
              stretch
              backgroundColor="transparent"
              horizontal
              pt={3}
              pb={3}
              // noLottie
              rowRenderer={(data, index) => <Row data={data} index={index} />}
              data={[...data.videos]}
            />
          </View>
        </>
      );
    }
  };

  let renderBuy = () => {
    return (
      <View stretch mh={5} btw={1} bbw={1} bc="#E2E2E2" pv={4} row>
        {/* <View stretch flex={0.7} backgroundColor='white' center pv={4} row>
          <View center circleRadius={6} backgroundColor='primary' onPress={() => {
            setCount(count + 1);
          }}>
            <Icon name="plus" type="Entypo" color="white" size={8} />
          </View>

          <Text color="secondaryText" size={7} bold mt={-2} ph={8}>{count}</Text>

          <View center circleRadius={6} backgroundColor='primary' onPress={() => {
            if (count > 0) {
              setCount(count - 1);
            }
          }}>
            <Icon name="minus" type="Entypo" color="white" size={8} />
          </View>
        </View> */}
        <View
          flex
          stretch
          center
          backgroundColor="primary"
          pv={4}
          onPress={() => {
            if (data.status === 'NEW') {
              modifyQuantity();
            } else {
              setModalWarningVisible(true);
            }
          }}>
          <Text color="white" size={7} bold mt={-2}>
            {count > 0
              ? I18n.t('unReserve')
              : data.category.type === 'CARS_FOR_SALE'
                ? I18n.t('reserveNow')
                : data.category.type === 'CARS_FOR_IMPORT'
                  ? I18n.t('orderNow')
                  : I18n.t('reserve')}
          </Text>
        </View>
      </View>
    );
  };

  let similarProducts = () => {
    return (
      <View stretch center>
        <Text color="primaryText" bold size={6.5} pt={3} pb={4} mt={-1}>
          {I18n.t('related')}
        </Text>
        <List
          flatlist
          center
          stretch
          horizontal
          stopRefresh
          noFlex
          limitData
          refreshControl={props.catList}
          backgroundColor="transparent"
          //   idPathInData={'id'}
          rowRenderer={(data, index) => (
            <ProductItemGrid data={data} cat={true} home={true} />
          )}
          apiRequest={{
            url: `${API_ENDPOINT}/product?similar=${id}`,
            params: {
              userId: user.id,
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
          noResultsLabel={I18n.t('No product related')}
        />
      </View>
    );
  };

  return (
    <Wrapper>
      <Header
        showShare={Object.keys(shareOptions).length > 1 ? true : false}
        showCart
        small
        loadingShare={loadingShare}
        share={() => {
          share();
        }}
      />
      {isLoading || isFetching ? (
        <View flex stretch center>
          <Indicator />
        </View>
      ) : error ? (
        <View flex stretch center>
          <Text color="primaryText" size={6.5}>
            {I18n.t('error')}
          </Text>
          <Text
            color="thirdly"
            size={6.5}
            line
            onPress={() => {
              queryClient.invalidateQueries('getProduct');
            }}>
            {I18n.t('ui-retry')}
          </Text>
        </View>
      ) : null}
      {data && !isFetching ? (
        <View flex stretch backgroundColor="bg">
          <ScrollView flex stretch pb={4}>
            <View center stretch height={30} mb={4}>
              <View
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: 0,
                  bottom: 0,
                  zIndex: -100,
                }}>
                <View flex={0.35} stretch backgroundColor="white" />
                <View flex={0.65} stretch backgroundColor="bg" />
              </View>
              {renderOffer()}
              {renderState()}
              <Swiper
                data={data.slider}
                appendURL
                height={responsiveHeight(30)}
                width={responsiveWidth(95)}
                imageHeight={30}
                imageWidth={95}
                resizeMode="cover"
                borderRadius={15}
                press={true}
                overridePress={() => {
                  imageViewerRef.current.toggleModal(true);
                  setImageViewerVisible(true);
                }}
              />
            </View>

            {renderBasicData()}
            {renderCarDetails()}
            {renderAdditional()}
            {renderAdditionalText()}
            {renderVideos()}
            {renderBuy()}
            {similarProducts()}
          </ScrollView>
          {data.slider ?
            <ImageViewer
              ref={imageViewerRef}
              data={data.slider}
              imageComp={imageViewerVisible}
              appendURL
            /> : null}
        </View>
      ) : null}
      <ModalLogin
        visible={modalLoginVisible}
        changeState={() => {
          setModalLoginVisible(false);
        }}
      />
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
      {data ? (
        <ModalWarning
          visible={modalWarningVisible}
          changeState={() => {
            setModalWarningVisible(false);
          }}
          title={
            data.status === 'SOLD'
              ? I18n.t('sorryCarSold')
              : I18n.t('sorryCarReserved')
          }
          subtitle={I18n.t('cantAddToCart')}
        />
      ) : null}
      <ModalWarning
        visible={modalExistCartVisible}
        changeState={() => {
          setModalExistCartVisible(false);
        }}
        title={I18n.t('youHaveReservedAlready')}
      />
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    user: state.auth.user,
    token: state.auth.token,
    rtl: state.lang.rtl,
    cartPrice: state.cart.price,
    cartProducts: state.cart.products,
    cartCount: state.cart.productsCount,
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
    company: state.company.company,
    catList: state.list.catList,
  };
};

export default connect(mapStateToProps, { modifyCart, isInCart, refreshList })(
  productDetails,
);
