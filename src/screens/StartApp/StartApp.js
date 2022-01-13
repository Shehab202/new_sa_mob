/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  View,
  Wrapper,
  Button,
  Picker,
  ScrollView,
  Form,
  Image,
  Navigation,
  showInfo,
} from '../../ui';
import {connect} from 'react-redux';
// import {API_ENDPOINT} from '../../configs';
import I18n from 'react-native-i18n';
import {validationSchema} from './validation';
import {API_ENDPOINT} from '../../configs';
import {SetCountry} from '../../actions/authActions';
import {Platform, Linking} from 'react-native';

import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import firebase from '@react-native-firebase/app';
import messaging from '@react-native-firebase/messaging';

let _notificationId = '';

function StartApp(props) {
  const {rtl} = props;
  const [province, setProvince] = useState(props.country);
  const [city, setCity] = useState(props.city);
  const [neighborhood, setNeighborhood] = useState(props.region);

  useEffect(() => {
    configurePushNotification();
    configureDeepLinking();
  }, []);

  const configureDeepLinking = () => {
    if (Platform.OS === 'android') {
      Linking.getInitialURL()
        .then((url) => {
          if (url) {
            const route = url.replace(/.*?:\/\//g, '');
            let data = route.split('/');
            showInfo(data[3] + '');
            if (data[2] === 'product') {
              Navigation.push({
                name: 'ProductDetails',
                passProps: {id: data[3] + ''},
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
    const route = event.url.replace(/.*?:\/\//g, '');
    let data = route.split('/');
    if (data[2] === 'product') {
      Navigation.push({
        name: 'ProductDetails',
        passProps: {id: data[3]},
      });
    }
  };

  const configurePushNotification = async () => {
    PushNotification.configure({
      onRegister: function (token) {},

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
              data: {id: notification.data.subjectId},
              onCancel: () => {},
            },
          });
        } else if (
          notification.userInteraction === true &&
          notification.data.subjectType === 'CHANGE_ORDER_STATUS'
        ) {
          Navigation.push({
            name: 'OrderDetails',
            passProps: {
              data: {id: notification.data.subjectId},
              onCancel: () => {},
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
              data: {id: notification.subjectId},
              onCancel: () => {},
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
              data: {id: notification.subjectId},
              onCancel: () => {},
            },
          });
        }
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
      if (enabled) {
        // user has permissions
        await messaging().requestPermission();
        this.notificationListener = firebase
          .notifications()
          .onNotification((notification) => {
            console.log('notificationListener ', notification);
            const {title, body, data} = notification;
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
                  data: {id: notification.data.subjectId},
                  onCancel: () => {},
                },
              });
            } else if (
              // notification.userInteraction === true &&
              notification.data.subjectType === 'CHANGE_ORDER_STATUS'
            ) {
              Navigation.push({
                name: 'OrderDetails',
                passProps: {
                  data: {id: notification.data.subjectId},
                  onCancel: () => {},
                },
              });
            }
          });
      } else {
        try {
          await messaging().requestPermission();
        } catch (error) {}
      }
    } else {
    }
  };

  let onSubmit = (values) => {
    props.SetCountry(province, city, neighborhood);
    rtl ? Navigation.navigateToHomeAr(true) : Navigation.navigateToHome(false);
  };

  let renderForm = ({injectFormProps, handleSubmit, errors, setFieldValue}) => (
    <View flex stretch ph={1} mt={10} mh={5}>
      <Picker
        setInitialValueAfterFetch={province.id}
        stretch
        isObject
        flex
        bold
        //bw={1}
        //bc="#858F96"
        ph={5}
        borderRadius={15}
        size={7}
        placeholder={I18n.t('Choose the branch')}
        //   color="primary"
        farArrow
        backgroundColor="white"
        color="secondary"
        mv={5}
        onChange={(value) => {
          setFieldValue('provinceId', value.id);
          setProvince(value);
        }}
        error={errors.provinceId}
        showSearchFilter
        apiRequest={{
          url: `${API_ENDPOINT}/branches`,
          params: {},
          responseResolver: (response) => {
            return {
              data: response.data.data,
            };
          },
          transformData: (item) => ({
            label: item.name,
            value: item,
          }),
        }}
      />
      <View flex stretch style={{justifyContent: 'flex-end'}}>
        <Button
          borderRadius={15}
          backgroundColor="secondary"
          mt={5}
          title={I18n.t('Confirm')}
          ph={5}
          size={9}
          bold
          elevation={5}
          stretch
          onPress={handleSubmit}
          center
        />
      </View>
    </View>
  );

  return (
    <Wrapper>
      <View flex stretch backgroundColor="#F2F2F2" center spaceBetween>
        <ScrollView flex stretch center pb={10} flexGrow>
          <View stretch center pv={20} backgroundColor="white">
            <Image
              source={require('../../assets/images/logo.png')}
              width={70}
              height={12}
              resizeMode={'stretch'}
              mv={10}
            />
          </View>
          <Form
            schema={{provinceId: ''}}
            onSubmit={onSubmit}
            render={renderForm}
            validationSchema={validationSchema}
          />
        </ScrollView>
      </View>
    </Wrapper>
  );
}

const mapStateToProps = (state) => {
  return {
    rtl: state.lang.rtl,
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
  };
};

export default connect(mapStateToProps, {SetCountry})(StartApp);
