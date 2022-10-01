/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import {
  View,
  Wrapper,
  Text,
  Image,
  Swiper,
  responsiveHeight,
  responsiveWidth,
  List,
  ScrollView,
  Icon,
  Navigation,
  Button,
  showInfo,
} from '../../../ui';
import { connect } from 'react-redux';
import Indicator from '../../../ui/Indicator';
import I18n from 'react-native-i18n';
import { getSlider } from '../../../actions/slider';
import Header from '../../../components/Header';
import { API_ENDPOINT } from '../../../configs';
import Row from './Row';
import RowCategry from '../Categories/Row';
import ModalLogin from '../../../components/Modal/ModalLogin';
import ModalAddOrder from '../../../components/Modal/ModalAddOrder';
import { refreshList } from '../../../actions/list';
import ModalDoneSent from '../../../components/Modal/ModalDoneSent';
import colors from '../../../ui/defaults/colors';
import ProductItemGrid from '../../../components/ProductItemGrid';
import ProductItem from '../../../components/ProductItem';
import SubscribeModal from '../../../components/Modal/SubscribeModal';
import SplashScreen from 'react-native-splash-screen';
import { Platform, Linking } from 'react-native';

import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-community/async-storage';
import Communications from 'react-native-communications';
import ModalSoon from '../../../components/Modal/ModalSoon';
import ModalSendOffer from '../../../components/Modal/ModalSendOffer';
import dynamicLinks from '@react-native-firebase/dynamic-links';

let _notificationId = '';

function Home(props) {
  SplashScreen.hide();
  const {
    rtl,
    loading,
    error,
    sliderData,
    token,
    company,
    first,
    second,
    third,
  } = props;
  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  const [visibleModalAddOrder, setVisibleModalAddOrder] = useState(false);
  const [visibleModalDoneSent, setVisibleModalDoneSent] = useState(false);
  const [visibleModalSoon, setVisibleModalSoon] = useState(false);
  const [loadingFList, setLoadingFList] = useState(true);
  const [loadingSList, setLoadingSList] = useState(true);
  const [loadingTList, setLoadingTList] = useState(true);
  const [errorFList, setErrorFList] = useState(false);
  const [errorSList, setErrorSList] = useState(false);
  const [errorTList, setErrorTList] = useState(false);
  const [show, setShow] = useState(true);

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

  const configurePushNotification = async () => {
    PushNotification.configure({
      onRegister: function (token) {
        // console.log('TOKEN:', token);
      },

      onNotification: function (notification) {
        console.log('onNotification ', notification);
        if (
          notification.userInteraction === true &&
          notification.data.subjectType === 'ADMIN'
        ) {
          Navigation.push('Notifications');
        } else if (
          notification.userInteraction === true &&
          notification.data.subjectType === 'PROMOCODE'
        ) {
          Navigation.push('Notifications');
        } else if (
          notification.userInteraction === true &&
          notification.data.subjectType === 'CONTACTUS'
        ) {
          Navigation.push('Notifications');
        }
        // else if (
        //   notification.userInteraction === true &&
        //   notification.data.subjectType === 'MESSAGE'
        // ) {
        //   Navigation.push('Chat');
        // }
        else if (
          notification.userInteraction === true &&
          notification.data.subjectType === 'ORDER'
        ) {
          Navigation.push({
            name: 'OrderDetails',
            passProps: {
              data: { id: notification.data.subjectId },
              onCancel: () => { },
            },
          });
        } else if (
          notification.userInteraction === true &&
          notification.data.subjectType === 'CHANGE_ORDER_STATUS'
        ) {
          Navigation.push({
            name: 'OrderDetails',
            passProps: {
              data: { id: notification.data.subjectId },
              onCancel: () => { },
            },
          });
        } else if (
          notification.userInteraction === true &&
          notification.data.subjectType === 'ALERT_PRODUCT'
        ) {
          Navigation.push({
            name: 'ProductDetails',
            passProps: {
              id: notification.data.subjectId,
              onCancel: () => { },
            },
          });
        } else if (
          !notification.userInteraction &&
          !notification.foreground &&
          notification.subjectType === 'ADMIN'
        ) {
          Navigation.push('Notifications');
        } else if (
          !notification.userInteraction &&
          !notification.foreground &&
          notification.subjectType === 'PROMOCODE'
        ) {
          Navigation.push('Notifications');
        } else if (
          !notification.userInteraction &&
          !notification.foreground &&
          notification.subjectType === 'CONTACTUS'
        ) {
          Navigation.push('Notifications');
        }
        // else if (
        //   !notification.userInteraction &&
        //   !notification.foreground &&
        //   notification.subjectType === 'MESSAGE'
        // ) {
        //   Navigation.push('Chat');
        // }
        else if (
          !notification.userInteraction &&
          !notification.foreground &&
          notification.subjectType === 'ORDER'
        ) {
          Navigation.push({
            name: 'OrderDetails',
            passProps: {
              data: { id: notification.subjectId },
              onCancel: () => { },
            },
          });
        } else if (
          !notification.userInteraction &&
          !notification.foreground &&
          notification.subjectType === 'CHANGE_ORDER_STATUS'
        ) {
          Navigation.push({
            name: 'OrderDetails',
            passProps: {
              data: { id: notification.subjectId },
              onCancel: () => { },
            },
          });
        } else if (
          !notification.userInteraction &&
          !notification.foreground &&
          notification.subjectType === 'ALERT_PRODUCT'
        ) {
          Navigation.push({
            name: 'ProductDetails',
            passProps: {
              id: notification.subjectId,
              onCancel: () => { },
            },
          });
        } else if (!notification.userInteraction && !notification.foreground) {
          Navigation.push('Notifications');
        } else if (notification.userInteraction === true) {
          Navigation.push('Notifications');
        }
        // else if (
        //   notification.userInteraction === false &&
        //   notification.foreground
        // ) {
        //   console.log('asdsadsa ', notification);
        //   PushNotification.localNotification({
        //     ...notification,
        //     message: notification.data.message,
        //     title: notification.data.title,
        //   });
        // }
        notification.finish(PushNotificationIOS.FetchResult.NoData);
      },
      // ios only
      permissions: {
        alert: true,
        badge: false,
        sound: true,
      },
      // ANDROID: GCM or FCM Sender ID
      senderID: '526709428246',
      popInitialNotification: true,
      requestPermissions: true,
    });
    if (Platform.OS === 'ios') {
      const enabled = await messaging().hasPermission();
      const fcmToken = await messaging().getToken();
      if (enabled) {
        // user has permissions
        await messaging().requestPermission();
        messaging().onMessage(async remoteMessage => {
          const { title, body, data, messageId } = remoteMessage.notification;
          let _notificationId1 = _notificationId;
          _notificationId = messageId;
          if (_notificationId1 !== messageId) {
            PushNotification.localNotification({
              ...remoteMessage.notification,
              title: title,
              message: body,
              data: data,
              userInfo: data,
            });
          }
        });
      } else {
        try {
          await messaging().requestPermission();
        } catch (error) { }
      }
    }
  };

  const handleDynamicLink = link => {
    // Handle dynamic link inside your own application
    console.log('LINK in::: ', link.url);
    const url = link.url;
    const parsed = url.replace(/.*?:\/\//g, '');
    let params = (parsed.split('?'))[1].split('&');
    console.log("PARAMS LINK::::: ", params);
    let id = params[0].split('=')[1];
    console.log("ID PARAMS LINK:::: ", id);
    Navigation.push({ name: 'ProductDetails', passProps: { id: id } });
  };

  useEffect(() => {
    configurePushNotification();
    configureDeepLinking();

    const unsubscribe = dynamicLinks().onLink(handleDynamicLink);

    dynamicLinks()
      .getInitialLink()
      .then(link => {
        handleDynamicLink(link);
      });

    return () => unsubscribe();
    // console.log("COMPANY:::: ", props.user);
  }, []);

  const [permissions, setPermissions] = useState({});

  useEffect(() => {
    if (Platform.OS === 'ios') {
      PushNotificationIOS.addEventListener(
        'notification',
        onRemoteNotification,
      );
      console.log('PushNotificationIOS PushNotificationIOS ');
    }
  }, []);

  const onRemoteNotification = notification => {
    const isClicked = notification.getData().userInteraction === 1;
    console.log('isClicked isClicked ', isClicked);
    if (isClicked) {
      // Navigate user to another screen
    } else {
      // Do something else with push notification
    }
  };

  const configureDeepLinking = () => {
    if (Platform.OS === 'android') {
      Linking.getInitialURL()
        .then(url => {
          console.log('url getInitialURL ', url);
          if (url) {
            // console.log('Initial url is: ' + url);
            const route = url.replace(/.*?:\/\//g, '');
            let data = route.split('/');
            showInfo(data[3] + '');
            if (data[2] === 'Product') {
              Navigation.push({
                name: 'ProductDetails',
                passProps: { id: data[3] + '' },
              });
            }
          }
        })
        .catch(err => console.error('An error occurred', err));
    } else {
      // this.addRoutesToDeepLinking();
    }
    Linking.addEventListener('url', handleOpenURL);
  };

  const handleOpenURL = event => {
    console.log('event.url ', event.url);
    const route = event.url.replace(/.*?:\/\//g, '');
    let data = route.split('/');
    console.log(data[0], data[1], data[2]);
    if (data[2] === 'Product') {
      Navigation.push({
        name: 'ProductDetails',
        passProps: { id: data[3] },
      });
    }
  };

  let onRefresh = () => {
    setLoadingFList(true);
    setLoadingSList(true);
    setLoadingTList(true);
    setShow(true);
    props.refreshList(['first', 'second', 'third']);
  };

  // useEffect(() => {
  //   let Subscription = null;
  //   const getSub = async () => {
  //     Subscription = await AsyncStorage.getItem('Subscription');
  //     console.log('Subscription ------- ', Subscription);
  //     if (!token && Subscription === null) {
  //       setTimeout(() => setVisibleModalSubscription(true), 5000);
  //     }
  //   };
  //   getSub();
  // }, []);

  return (
    // stopWave
    <Wrapper loading={loading || loadingSList || loadingFList || loadingTList}>
      <View flex stretch backgroundColor="bg">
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
        <Header
          homeImage
          backgroundColor="white"
          hideBack
          homeIcon
          showMenu
          showSearch
          showCart
        // showTakePhoto
        />
        {/* <View stretch center>
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,
            }}>
            <View flex stretch backgroundColor="white" />
            <View flex stretch backgroundColor="bg" />
          </View>
          <View
            borderRadius={10}
            pv={2}
            ph={6}
            elevation={2}
            center
            backgroundColor="secondary"
            onPress={() => {
              if (!token) {
                setVisibleModalLogin(true);
              } else {
                setVisibleModalAddOrder(true);
              }
            }}>
            <View row stretch>
              <Image
                source={require('../../../assets/images/addCar_white.png')}
                equalSize={7}
                resizeMode="contain"
              />
              <Text color="white" ph={3} center size={6}>
                {I18n.t('homeRequest')}
              </Text>
            </View>
          </View>
        </View> */}
        <ScrollView
          flex
          stretch
          onRefresh={() => {
            onRefresh();
          }}>
          {sliderData.length !== 0 ? (
            <View center stretch height={30} mt={6} mb={4}>
              <Swiper
                data={sliderData}
                height={responsiveHeight(30)}
                width={responsiveWidth(95)}
                imageHeight={30}
                imageWidth={95}
                resizeMode="cover"
                borderRadius={15}
                press={true}
              />
            </View>
          ) : null}

          <View flews stretch mh={3}>
            <View flex stretch row spaceBetween>
              <Text size={7.5} bold>
                {I18n.t('interiorColorOffers')}
              </Text>
              <Text
                size={6.5}
                color={colors.secondaryText}
                onPress={() => {
                  Navigation.push({
                    name: 'TypeShow',
                    passProps: {
                      name: I18n.t('interiorColorOffers'),
                      // type: 'THIRD_CATEGORY',
                      // hasOffer: true,
                      various: true,
                    },
                  });
                }}>
                {I18n.t('seeAll')}
              </Text>
            </View>
            <List
              flatlist
              backgroundColor="transparent"
              key={'gridView'}
              horizontal
              pt={2}
              // style={{ transform: [{ scaleX: -1 }]}}
              refreshControl={first}
              idPathInData={'id'}
              rowRenderer={(data, index) => (
                <ProductItem
                  data={data}
                  home={true}
                  index={index}
                  various={true}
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
              )}
              apiRequest={{
                url: `${API_ENDPOINT}/product`,
                params: {
                  // type: 'THIRD_CATEGORY',
                  userId: props.user.id,
                  // hasOffer: true,
                  hasVariousInteriorColor: true,
                  // sortByPrice: sortByPrice,
                  // tradeMark: tradeMark,
                  // branch: props.country.id,
                  // city: props.city.id,
                  // region: props.region.id,
                },
                responseResolver: response => {
                  console.log("RESPONSE:::: ", response);
                  setErrorFList(false);
                  setLoadingFList(false);
                  console.log('------------------999');
                  return {
                    data: response.data.data,
                    pageCount: response.data.pageCount,
                  };
                },
                onError: error => {
                  console.log('eeeeeeeeeeeee ', error);
                  setErrorFList(true);
                  setLoadingFList(false);
                  console.log('------------------999');

                  I18n.t('ui-error-happened');
                },
              }}
              noResultsLabel={I18n.t('No products')}
            />
          </View>

          <View flex stretch mh={3}>
            <Text size={7.5} bold>
              {I18n.t('categories')}
            </Text>
            <List
              flatlist
              backgroundColor="transparent"
              key={'gridView'}
              pt={3}
              // style={{ transform: [{ scaleX: -1 }]}}
              refreshControl={third}
              idPathInData={'id'}
              rowRenderer={(data, index) => (
                <Row
                  data={data}
                  index={index}
                  showSoonModal={() => {
                    setVisibleModalSoon(true);
                  }}
                />
              )}
              apiRequest={{
                url: `${API_ENDPOINT}/category`,
                params: {},
                responseResolver: response => {
                  setErrorTList(false);
                  setLoadingTList(false);
                  return {
                    data: response.data.data,
                    pageCount: response.data.pageCount,
                  };
                },
                onError: error => {
                  setErrorTList(true);
                  setLoadingTList(false);

                  I18n.t('ui-error-happened');
                },
              }}
              noResultsLabel={I18n.t('noCategories')}
            />
          </View>

          <View flews stretch mh={3}>
            <Text size={7.5} bold>
              {I18n.t('mostViews')}
            </Text>
            <List
              flatlist
              backgroundColor="transparent"
              pt={3}
              key={'gridView'}
              horizontal
              stopRefresh
              noFlex
              limitData
              refreshControl={second}
              idPathInData={'id'}
              rowRenderer={(data, index) => (
                <ProductItemGrid
                  data={data}
                  index={index}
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
              )}
              apiRequest={{
                url: `${API_ENDPOINT}/product`,
                params: {
                  // type: 'THIRD_CATEGORY',
                  userId: props.user.id,
                  mostViews: true,
                  // sortByPrice: sortByPrice,
                  // tradeMark: tradeMark,
                  // branch: props.country.id,
                  // city: props.city.id,
                  // region: props.region.id,
                },
                responseResolver: response => {
                  setErrorSList(false);
                  setLoadingSList(false);
                  return {
                    data: response.data.data,
                    pageCount: response.data.pageCount,
                  };
                },
                onError: error => {
                  setErrorSList(true);
                  setLoadingSList(false);
                  I18n.t('ui-error-happened');
                },
              }}
              noResultsLabel={I18n.t('No products')}
            />
          </View>
          <ModalSoon
            visible={visibleModalSoon}
            changeState={() => {
              setVisibleModalSoon(false);
            }}
          />
          <ModalLogin
            visible={visibleModalLogin}
            changeState={() => {
              setVisibleModalLogin(false);
            }}
          />
          <ModalAddOrder
            visible={visibleModalAddOrder}
            changeState={() => {
              setVisibleModalAddOrder(false);
            }}
            onDone={() => {
              setVisibleModalAddOrder(false);
              setTimeout(() => {
                setVisibleModalDoneSent(true);
              }, 500);
            }}
          />
          <ModalDoneSent
            visible={visibleModalDoneSent}
            changeState={() => {
              setVisibleModalDoneSent(false);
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
        </ScrollView>
      </View>
      {loading ||
        loadingFList ||
        loadingSList ||
        error ||
        errorFList ||
        errorSList ? (
        <View
          backgroundColor="white"
          center
          style={{
            position: 'absolute',
            bottom: 0,
            height: '100%',
            width: '100%',
          }}>
          {loading || loadingFList || loadingSList || loadingTList
            ? null
            : null}
          {error || errorFList || errorSList || errorTList ? (
            <View stretch center>
              {console.log({ error, errorFList, errorSList })}
              <Text color="red">{I18n.t('ui-error-happened')}</Text>
              <Button
                backgroundColor={colors.primary}
                width={80}
                mt={5}
                title={I18n.t('ui-retry')}
                onPress={() => {
                  if (error) {
                    props.getSlider();
                  } else if (errorFList) {
                    setLoadingFList(true);
                    setErrorFList(false);
                    props.refreshList(['first']);
                  } else if (errorSList) {
                    setLoadingSList(true);
                    setErrorSList(false);
                    props.refreshList(['second']);
                  } else if (errorTList) {
                    setLoadingTList(true);
                    setErrorTList(false);
                    props.refreshList(['third']);
                  }
                }}
              />
            </View>
          ) : null}
        </View>
      ) : null}
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    user: state.auth.user,
    token: state.auth.token,
    rtl: state.lang.rtl,
    sliderData: state.slider.sliderData,
    loading: state.slider.loading,
    error: state.slider.error,
    company: state.company.company,
    first: state.list.first,
    second: state.list.second,
    third: state.list.third,
    country: state.auth.country,
  };
};

export default connect(mapStateToProps, { getSlider, refreshList })(Home);
