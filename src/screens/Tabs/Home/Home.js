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
import firebase from '@react-native-firebase/app';
import AsyncStorage from '@react-native-community/async-storage';
import Communications from 'react-native-communications';

let _notificationId = '';

function Home(props) {
  SplashScreen.hide();
  const { rtl, loading, error, sliderData, token, company } = props;
  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  const [visibleModalAddOrder, setVisibleModalAddOrder] = useState(false);
  const [visibleModalDoneSent, setVisibleModalDoneSent] = useState(false);
  const [loadingFList, setLoadingFList] = useState(true);
  const [loadingSList, setLoadingSList] = useState(true);
  const [errorFList, setErrorFList] = useState(false);
  const [errorSList, setErrorSList] = useState(false);
  const [show, setShow] = useState(true);
  const [visibleModalSubscription, setVisibleModalSubscription] = useState(
    false,
  );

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
        } else if (
          notification.userInteraction === true &&
          notification.data.subjectType === 'MESSAGE'
        ) {
          Navigation.push('Chat');
        } else if (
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
        } else if (
          !notification.userInteraction &&
          !notification.foreground &&
          notification.subjectType === 'MESSAGE'
        ) {
          Navigation.push('Chat');
        } else if (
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
      const enabled = await firebase.messaging().hasPermission();
      if (enabled) {
        console.log('enabled enabled ', enabled);
        // user has permissions
        await firebase.messaging().requestPermission();
        this.notificationListener = firebase
          .notifications()
          .onNotification((notification) => {
            console.log('notificationListener ', notification);
            const { title, body, data } = notification;
            console.log('notificationListener data', data, title, body);
            let _notificationId1 = _notificationId;
            _notificationId = notification._notificationId;
            if (_notificationId1 !== notification._notificationId) {
              // PushNotificationIOS.presentLocalNotification({
              //   ...notification,
              //   alertTitle: title,
              //   alertBody: body,
              //   userInfo: data,
              // });
              PushNotification.localNotification({
                ...notification,
                title: title,
                message: body,
                data: data,
                userInfo: data,
              });
            }
          });
        this.notificationOpenedListener = firebase
          .notifications()
          .onNotificationOpened((notificationOpen: NotificationOpen) => {
            console.log('notificationOpen ', notificationOpen);
            console.log(
              'notificationOpen.notification.data Notification ',
              notificationOpen.notification,
            );
            PushNotificationIOS.setApplicationIconBadgeNumber(0);
            // Get the action triggered by the notification being opened
            const action = notificationOpen.action;
            // Get information about the notification that was opened
            const notification: Notification = notificationOpen.notification;

            if (
              // notification.userInteraction === true &&
              notification.data.subjectType === 'ADMIN'
            ) {
              Navigation.push('Notifications');
            } else if (
              // notification.userInteraction === true &&
              notification.data.subjectType === 'PROMOCODE'
            ) {
              Navigation.push('Notifications');
            } else if (
              // notification.userInteraction === true &&
              notification.data.subjectType === 'CONTACTUS'
            ) {
              Navigation.push('Notifications');
            } else if (
              // notification.userInteraction === true &&
              notification.data.subjectType === 'MESSAGE'
            ) {
              Navigation.push('Chat');
            } else if (
              // notification.userInteraction === true &&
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
              // notification.userInteraction === true &&
              notification.data.subjectType === 'CHANGE_ORDER_STATUS'
            ) {
              Navigation.push({
                name: 'OrderDetails',
                passProps: {
                  data: { id: notification.data.subjectId },
                  onCancel: () => { },
                },
              });
            }
          });
      } else {
        try {
          await firebase.messaging().requestPermission();
        } catch (error) { }
      }
    } else {
    }
  };

  useEffect(() => {
    configurePushNotification();
    configureDeepLinking();
  }, []);

  const [permissions, setPermissions] = useState({});

  useEffect(() => {
    PushNotificationIOS.addEventListener('notification', onRemoteNotification);
    console.log('PushNotificationIOS PushNotificationIOS ');
  });

  const onRemoteNotification = (notification) => {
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
        .then((url) => {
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
        .catch((err) => console.error('An error occurred', err));
    } else {
      // this.addRoutesToDeepLinking();
    }
    Linking.addEventListener('url', handleOpenURL);
  };

  const handleOpenURL = (event) => {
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
    setShow(true);
    props.refreshList(['first', 'second']);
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
    <Wrapper loading={loading || loadingSList || loadingFList}>
      <View flex stretch backgroundColor="bg">
        <View
          style={{
            position: 'absolute',
            bottom: 10,
            right: props.rtl ? undefined : 20,
            left: props.rtl ? 20 : undefined,
            zIndex: 201,
          }}>
          <View
            circleRadius={12}
            center
            backgroundColor="#38C94C"
            elevation={4}
            onPress={() => {
              Linking.openURL(
                'whatsapp://send?phone=' + company.whatsappNumber,
              );
            }}>
            <Icon name="whatsapp" type="FontAwesome" size={12} color="white" />
          </View>
          <View
            mt={4}
            circleRadius={12}
            center
            backgroundColor="#E30613"
            elevation={4}
            onPress={() => {
              Communications.phonecall(`${company.whatsappNumber}`, true);
            }}>
            <Icon name="phone" type="FontAwesome" size={11} color="white" />
          </View>
        </View>
        <Header
          homeImage
          backgroundColor="white"
          hideBack
          showMenu
          showSearch
          showCart
        // showTakePhoto
        />
        <View stretch center>
          <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
            <View flex stretch backgroundColor='white' />
            <View flex stretch backgroundColor='bg' />
          </View>
          <View borderRadius={10} pv={2} ph={6} elevation={2} center backgroundColor='secondary' onPress={() => {

          }}>
            <View row stretch>
              <Image source={require('../../../assets/images/addCar_white.png')} equalSize={7} resizeMode="contain" />
              <Text color="white" ph={3} center size={6}>{I18n.t('homeRequest')}</Text>
            </View>
          </View>
        </View>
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

          {/* {show ? (
            <View stretch>
              <List
                flatlist
                mb={8}
                backgroundColor="transparent"
                refreshControl={props.first}
                horizontal
                idPathInData={'id'}
                rowRenderer={(data, index) => <Row data={data} index={index} />}
                apiRequest={{
                  url: `${API_ENDPOINT}/images?type=HOME_IMAGES`,
                  params: {
                    branch: props.country.id,
                  },
                  responseResolver: response => {
                    setErrorFList(false);
                    setLoadingFList(false);
                    response.data.data.length === 0 ? setShow(false) : null;
                    return {
                      data: response.data.data,
                      pageCount: response.data.pageCount,
                    };
                  },
                  onError: () => {
                    setErrorFList(true);
                    setLoadingFList(false);
                    I18n.t('ui-error-happened');
                  },
                }}
              />
            </View>
          ) : null} */}

          <View flews stretch mh={2}>
            <View flex stretch row spaceBetween>
              <Text size={7.5}>
                {I18n.t('newOffers')}
              </Text>
              <Text
                size={6.5}
                color={colors.secondaryText}
                onPress={() => {
                  Navigation.push({
                    name: 'TypeShow',
                    passProps: {
                      name: I18n.t('newOffers'),
                      // type: 'THIRD_CATEGORY',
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
              refreshControl={loadingFList}
              idPathInData={'id'}
              rowRenderer={(data, index) => (
                <ProductItem data={data} home={true} />
              )}
              apiRequest={{
                url: `https://ordersadmin.net/Sayartk-Backend/product`,
                params: {
                  // type: 'THIRD_CATEGORY',
                  userId: props.user.id,
                  // sortByPrice: sortByPrice,
                  // tradeMark: tradeMark,
                  // branch: props.country.id,
                  // city: props.city.id,
                  // region: props.region.id,
                },
                responseResolver: (response) => {
                  setErrorFList(false);
                  setLoadingFList(false);
                  console.log('------------------999');
                  return {
                    data: response.data.data,
                    pageCount: response.data.pageCount,
                  };
                },
                onError: (error) => {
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

          <View flews stretch mh={2} mt={5}>
            <View flex stretch row spaceBetween>
              <Text size={9} bold>
                {I18n.t('Discounts')}
              </Text>
              <Text
                size={7}
                color={colors.graytextC}
                onPress={() => {
                  Navigation.push({
                    name: 'TypeShow',
                    passProps: {
                      name: I18n.t('Discounts'),
                      hasOffer: true,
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
              refreshControl={loadingFList}
              idPathInData={'id'}
              rowRenderer={(data, index) => (
                <ProductItemGrid data={data} cat={true} />
              )}
              apiRequest={{
                url: `${API_ENDPOINT}/product?hasOffer=true`,
                params: {
                  // type: 'THIRD_CATEGORY',
                  userId: props.user.id,
                  // sortByPrice: sortByPrice,
                  // tradeMark: tradeMark,
                  // branch: props.country.id,
                  // city: props.city.id,
                  // region: props.region.id,
                },
                responseResolver: (response) => {
                  setErrorFList(false);
                  setLoadingFList(false);
                  return {
                    data: response.data.data,
                    pageCount: response.data.pageCount,
                  };
                },
                onError: (error) => {
                  setErrorFList(true);
                  setLoadingFList(false);
                  I18n.t('ui-error-happened');
                },
              }}
              noResultsLabel={I18n.t('No products')}
            />
          </View>
          <View btw={2} bc="#E2E2E2" p={2} stretch mt={8} mh={25} />

          <List
            flatlist
            backgroundColor="transparent"
            // columns={2}
            refreshControl={props.second}
            idPathInData={'id'}
            rowRenderer={(data, index) => (
              <RowCategry data={data} index={index} parentId={data.id} />
            )}
            apiRequest={{
              url: `${API_ENDPOINT}/category`,
              params: { limit: 50 },
              responseResolver: (response) => {
                setErrorSList(false);
                setLoadingSList(false);
                return {
                  data: response.data.data,
                  pageCount: response.data.pageCount,
                };
              },
              onError: () => {
                setErrorSList(true);
                setLoadingSList(false);
                I18n.t('ui-error-happened');
              },
            }}
          />
          <View btw={2} bc="#E2E2E2" p={2} stretch mt={5} mh={25} />
          <View flex stretch center m={10}>
            <Text mb={5} size={8}>
              {I18n.t('contactWith')}
            </Text>
            <View flex stretch row spaceAround>
              {company.socialLinks.map((item) => {
                if (item.key === 'INSTAGRAM') {
                  return (
                    <View
                      key={item.key}
                      stretch
                      ph={5}
                      mh={5}
                      flex
                      center
                      bw={1}
                      bc={colors.secondary}
                      onPress={() => {
                        Linking.openURL(item.value)
                          .then(() => { })
                          .catch(() => { });
                      }}>
                      <Icon name="instagram" type="Zocial" size={12} />
                    </View>
                  );
                } else if (item.key === 'FACEBOOK') {
                  return (
                    <View
                      key={item.key}
                      stretch
                      ph={5}
                      mh={5}
                      flex
                      center
                      bw={1}
                      bc={colors.secondary}
                      onPress={() => {
                        Linking.openURL(item.value)
                          .then(() => { })
                          .catch(() => { });
                      }}>
                      <Icon name="facebook" type="Fontisto" size={12} />
                    </View>
                  );
                } else if (item.key === 'SNAPCHAT') {
                  return (
                    <View
                      stretch
                      key={item.key}
                      ph={5}
                      mh={5}
                      flex
                      center
                      bw={1}
                      bc={colors.secondary}
                      onPress={() => {
                        Linking.openURL(item.value)
                          .then(() => { })
                          .catch(() => { });
                      }}>
                      <Icon
                        name="snapchat-ghost"
                        type="FontAwesome"
                        size={12}
                      />
                    </View>
                  );
                } else if (item.key === 'WHATSAPP') {
                  return (
                    <View
                      key={item.key}
                      stretch
                      ph={5}
                      mh={5}
                      flex
                      pv={3}
                      center
                      bw={1}
                      bc={colors.secondary}
                      onPress={() => {
                        let url =
                          'whatsapp://send?text=' + '' + '&phone=' + item.value;
                        Linking.openURL(url)
                          .then(() => { })
                          .catch(() => { });
                      }}>
                      <Icon name="whatsapp" type="FontAwesome" size={12} />
                    </View>
                  );
                }
              })}
            </View>
          </View>
          <SubscribeModal
            visible={visibleModalSubscription}
            changeState={() => {
              setVisibleModalSubscription(false);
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
            height: '88%',
            width: '100%',
          }}>
          {loading || loadingSList || loadingSList ? <Indicator /> : null}
          {error || errorFList || errorSList ? (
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
                  } else if (setErrorFList) {
                    setLoadingFList(true);
                    setErrorFList(false);
                    props.refreshList(['first']);
                  } else if (setErrorSList) {
                    setLoadingSList(true);
                    setErrorSList(false);
                    props.refreshList(['second']);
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

const mapStateToProps = (state) => {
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
    country: state.auth.country,
  };
};

export default connect(mapStateToProps, { getSlider, refreshList })(Home);
