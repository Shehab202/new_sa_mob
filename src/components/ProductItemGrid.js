/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-shadow */
/* eslint-disable radix */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Navigation,
  Icon,
  Image,
  showInfo,
  SoundEffect,
  responsiveWidth,
  showError,
  showSuccess,
} from '../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import ModalLogin from './Modal/ModalLogin';
import { API_ENDPOINT } from '../configs';
import { modifyCart } from '../actions/cart';
import { Favourite } from './Favourite';
import { refreshList } from '../actions/list';
import ModalDelete from './Modal/ModalDelete';
import ModalWarning from './Modal/ModalWarning';
import colors from '../ui/defaults/colors';
import ModalSelectSizeColor from './Modal/ModalSelectSizeColor';
import Indicator from '../ui/Indicator';
import axios from 'axios';
import Share from 'react-native-share';
import RNFetchBlob from 'react-native-fetch-blob';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import { Platform } from 'react-native';
import { calculatePrice } from '../ui/utils/calculatePrice';

const ProductItemGrid = props => {
  const {
    home,
    rtl,
    data,
    openOfferModal,
    user,
    token,
    cartProducts,
    modifyCart,
    lang,
    subscription,
  } = props;

  const [fav, setFav] = useState(props.fav ? props.fav : data.favorite);
  const [loadingFav, setLoadingFav] = useState(false);
  const [modalLoginVisible, setModalLoginVisible] = useState(false);
  const [loadingShare, setLoadingShare] = useState(false);
  const [shareOptions, setShareOptions] = useState({});
  const [inCart, setInCart] = useState(false);
  const [modalRemoveFromCart, setModalRemoveFromCart] = useState(false);
  const [modalWarningVisible, setModalWarningVisible] = useState(false);
  const [modalExistCartVisible, setModalExistCartVisible] = useState(false);
  const [loadingSub, setLoadingSub] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const [priceAfterOffer, setPriceAfterOffer] = useState(0);

  let shareSetup = async (price) => {
    let link1 = `https://syartak/share?id=${data.id ? data.id : data._id}`;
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
        `${typeof data.name === 'object' ? data.name[lang] : data.name}` +
        ' - ' +
        I18n.t('model') +
        ` "${typeof data.model.name === 'object' ? data.model.name[lang] : data.model.name}"` +
        '\n' +
        I18n.t('thePrice') +
        ` ${price} ${I18n.t('EG')} ` +
        I18n.t('through1') +
        '\n' + link,
      url: '',
      subject: 'Share Link',
    });
  }

  useEffect(() => {
    let prices = calculatePrice(data, props.company);
    if (prices[0] === 0 && prices[1] === 0) {
      prices[0] = data.price; prices[1] = data.priceAfterOffer;
    }
    setTotalPrice(prices[0]);
    setPriceAfterOffer(prices[1]);
    setFav(props.fav ? props.fav : data.favorite);
    shareSetup(prices[1]);
  }, [data]);

  useEffect(() => {
    if (cartProducts.findIndex(x => x.id === (data.id ? data.id : data._id)) !== -1) {
      setInCart(true);
    } else {
      setInCart(false);
    }
  }, [cartProducts]);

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

  let addToCart = (add = false) => {
    if (!add) {
      let prods = cartProducts.slice();
      let index = prods.findIndex(x => x.id === (data.id ? data.id : data._id));
      if (index !== -1) {
        prods.splice(index, 1);
        modifyCart(prods, 0);
      }
    } else {
      if (cartProducts.length > 0) {
        setModalExistCartVisible(true);
        return;
      }
      let prods = cartProducts.slice();
      prods.push({
        id: data.id ? data.id : data._id,
        product: data,
        quantity: 1,
        price: priceAfterOffer * 1,
      });
      modifyCart(prods, 0);
      showSuccess(I18n.t('Added successfully'));
    }
  };

  let addRemoveFav = (isFav = false) => {
    setLoadingFav(true);
    if (fav) {
      axios
        .delete(`${API_ENDPOINT}/favorites`, { data: { product: data.id ? data.id : data._id } })
        .then(res => {
          setLoadingFav(false);
          setFav(false);
          props.refreshList([
            'favList',
            'second',
            'first',
            'serList',
            'catList',
          ]);
          showSuccess(I18n.t('Done remove to favorite successfully'));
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

  const cancelSub = () => {
    setLoadingSub(true);
    axios.delete(`${API_ENDPOINT}/subscription/${props.id}`).then(res => {
      setLoadingSub(false);
      props.refreshList(['subList']);
      showSuccess(I18n.t('followOfferCanceled'));
    }).catch(error => {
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

  let renderOffer = () => {
    if (data.variousInteriorColor && (data.variousInteriorColor.code || data.variousInteriorColor.code2)) {
      return (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: !rtl ? 0 : undefined,
            left: !rtl ? undefined : 0,
            zIndex: 201,
          }}
          backgroundColor="transparent"
          center
          bw={1} bc="#ADADAD"
          borderRadius={8}
          height={2} width={8}
          m={2}>
          {/* <Text
            color="white"
            size={5.5}
            bold
            pb={1}
            mt={-1}>{`${data.variousInteriorColor.name}`}</Text> */}
          <View stretch flex row>
            {data.variousInteriorColor.code ? <View flex stretch backgroundColor={`${data.variousInteriorColor.code.includes('#') ? '' : '#'}${data.variousInteriorColor.code}`} /> : null}
            {data.variousInteriorColor.code2 ? <View flex stretch backgroundColor={`${data.variousInteriorColor.code2.includes('#') ? '' : '#'}${data.variousInteriorColor.code2}`} /> : null}
          </View>
        </View>
      );
    }
    if (data.offer) {
      return (
        <View
          style={{
            position: 'absolute',
            top: 0,
            right: rtl ? undefined : 0,
            left: rtl ? 0 : undefined,
            zIndex: 201,
          }}
          backgroundColor="thirdly"
          center
          borderRadius={8}
          ph={3}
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
            bottom: 0,
            right: rtl ? 0 : undefined,
            left: rtl ? undefined : 0,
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

  let renderIncExMessage = () => {
    // return (
    //   <View row stretch mt={-2} flex>
    //     <Text color="secondaryText" size={3.5}>{I18n.t('included')}</Text>
    //     {data.category.included && data.category.included.map((item, index) => (
    //       <Text color="secondaryText" size={3.5}>{` ${I18n.t(`${item}`)} ${data.category.included.length - 1 === index ? '' : I18n.t('and')}`}</Text>
    //     ))}
    //     {data.category.excluded && data.category.excluded.length > 0 ? <Text color="secondaryText" size={3.5}>{I18n.t('except')}</Text> : null}
    //     {data.category.excluded && data.category.excluded.map((item, index) => (
    //       <Text color="secondaryText" size={3.5}>{` ${I18n.t(`${item}`)} ${data.category.excluded.length - 1 === index ? '' : I18n.t('and')}`}</Text>
    //     ))}
    //   </View>
    // );
    if (data.includingTaxesAndPlatesExceptInsurance) {
      return (
        <Text color="secondaryText" size={4} numberOfLines={1} mt={-1}>
          {I18n.t('incTaxAndPlateExInsurance')}
        </Text>
      );
    }
    if (data.includingTransferAndOwnershipExceptInsurance) {
      return (
        <Text color="secondaryText" size={4} numberOfLines={1} mt={-1}>
          {I18n.t('incTransferAndOwnerExInsurance')}
        </Text>
      );
    }
    if (data.includingAndExceptCustomsAndTaxes) {
      return (
        <Text color="secondaryText" size={4} numberOfLines={1} mt={-1}>
          {I18n.t('incAndExCustomsAndTaxes')}
        </Text>
      );
    }
  };

  let renderViews = () => {
    return (
      <Text color="secondaryText" mt={-2} size={4.5}>{`${I18n.t(
        'viewsCount',
      )}: ${data.numberOfViews}`}</Text>
    );
  };

  let renderButton = () => {
    if (data.category.sendOffers) {
      return (
        <View
          ph={3}
          pv={1}
          mt={1}
          backgroundColor="secondary"
          center
          borderRadius={8}
          onPress={() => {
            if (openOfferModal) {
              openOfferModal(
                user.phone,
                data.brand.id,
                data.class.id,
                data.carType.id,
                data.model.id,
                data.id ? data.id : data._id,
              );
            }
          }}>
          <Text size={5} color="white" mt={-2}>
            {I18n.t('sendOtherOffers')}
          </Text>
        </View>
      );
    } else {
      return <View pv={5} />;
    }
  };

  let renderFav = () => {
    return (
      <View
        center
        onPress={() => {
          if (!token) {
            setModalLoginVisible(true);
          } else {
            addRemoveFav(props.fav);
          }
        }}>
        {loadingFav ? <Indicator /> : null}
        {loadingFav ? null : fav ? (
          <Icon name="heart" type="FontAwesome" color="thirdly" size={9} />
        ) : (
          <Icon name="heart-o" type="FontAwesome" color="primary" size={9} />
        )}
      </View>
    );
  };

  let renderCart = () => {
    return (
      <View
        center
        mh={2}
        onPress={() => {
          if (!token) {
            setModalLoginVisible(true);
            return;
          }
          if (data.status !== 'NEW') {
            setModalWarningVisible(true);
            return;
          }
          if (inCart) {
            setModalRemoveFromCart(true);
          } else {
            addToCart(true);
          }
        }}>
        <Icon
          name={inCart ? 'shopping-bag' : 'handbag'}
          type={inCart ? 'FontAwesome' : 'SimpleLineIcons'}
          color="primary"
          size={8}
        />
      </View>
    );
  };

  let renderShare = () => {
    return (
      <View
        center
        onPress={() => {
          share();
        }}>
        {loadingShare ? (
          <Indicator />
        ) : (
          <Icon name="share" type="Entypo" color="primary" size={9} />
        )}
      </View>
    );
  };

  let renderRemoveFromSub = () => {
    return (
      <View style={{ position: 'absolute', left: rtl ? 3 : undefined, right: rtl ? undefined : 3, top: 3, zIndex: 401 }} circleRadius={6} center
        backgroundColor='#D8D8D8' onPress={loadingSub ? undefined : () => {
          cancelSub();
        }}>
        {loadingSub ? <Indicator color={colors.primaryText} /> : <Icon name="close" type="AntDesign" color="primaryText" size={8} />}
      </View>
    );
  }

  return (
    <View flex stretch center>
      <View
        stretch
        ml={home || (props.inFav && !rtl) ? 4 : props.cat ? 2 : 0}
        mr={props.cat || (props.inFav && rtl) ? 4 : 0}
        style={
          (home && rtl) || (props.inFav && rtl)
            ? { transform: [{ scaleX: -1 }] }
            : undefined
        }
        backgroundColor="white"
        borderRadius={10}
        mb={3}
        pb={4}
        width={props.cat || props.inFav ? 45 : 40}
        onPress={() => {
          Navigation.push({ name: 'ProductDetails', passProps: { id: data.id ? data.id : data._id } });
        }}>
        <View
          flex={props.cat ? 1 : undefined}
          width={props.cat || props.inFav ? 45 : 40}
          height={20}
          style={{
            borderRadius: 10,
            overflow: 'hidden',
            alignSelf: 'flex-start',
          }}>
          <Image
            source={{ uri: `${API_ENDPOINT}${data.image}` }}
            style={{ borderRadius: 10, overflow: 'hidden' }}
            flex
            stretch
            height={20}
            resizeMode="stretch"
          />
          {subscription ? renderRemoveFromSub() : null}
          {renderOffer()}
          {renderState()}
        </View>
        <View flex stretch ph={3}>
          <Text bold size={6.5} numberOfLines={Platform.OS === 'ios' ? 1 : 2}>
            {typeof data.name === 'object' ? data.name[lang] : data.name}
          </Text>
          <Text size={6} color="secondaryText" mt={-2}>
            {typeof data.brand.name === 'object' ? data.brand.name[lang] : data.brand.name}
          </Text>
          <Text color="secondary" size={6} bold mt={-2}>{`${priceAfterOffer
            } ${I18n.t('EG')}`}</Text>
          {renderIncExMessage()}
          {renderViews()}
          <View row center mv={1}>
            {subscription ? null : renderFav()}
            {renderCart()}
            {renderShare()}
          </View>
          {/* {renderButton()} */}
        </View>
      </View>
      {modalLoginVisible ? (
        <ModalLogin
          visible={modalLoginVisible}
          changeState={() => {
            setModalLoginVisible(false);
          }}
        />
      ) : null}
      {modalRemoveFromCart ? (
        <ModalDelete
          visible={modalRemoveFromCart}
          changeState={() => {
            setModalRemoveFromCart(false);
          }}
          title={I18n.t('sureRemoveFromCart')}
          onDone={() => {
            setModalRemoveFromCart(false);
            addToCart(false);
          }}
        />
      ) : null}
      {modalWarningVisible ? (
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
      {modalExistCartVisible ? (
        <ModalWarning
          visible={modalExistCartVisible}
          changeState={() => {
            setModalExistCartVisible(false);
          }}
          title={I18n.t('youHaveReservedAlready')}
        />
      ) : null}
    </View>
  );
};

const mapStateToProps = state => {
  return {
    user: state.auth.user,
    token: state.auth.token,
    rtl: state.lang.rtl,
    lang: state.lang.lang,
    cartPrice: state.cart.price,
    cartProducts: state.cart.products,
    cartCount: state.cart.productsCount,
    company: state.company.company,
  };
};

export default connect(mapStateToProps, { modifyCart, refreshList })(
  ProductItemGrid,
);
