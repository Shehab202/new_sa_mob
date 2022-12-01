/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState, useEffect} from 'react';
import {
  View,
  Wrapper,
  responsiveWidth,
  Navigation,
  showSuccess,
  showError,
  Text,
} from '../../ui';
import {connect} from 'react-redux';
import {API_ENDPOINT} from '../../configs';
import I18n from 'react-native-i18n';
import Header from '../../components/Header';
import WebView from 'react-native-webview';
import Indicator from '../../ui/Indicator';
import axios from 'axios';
import ModalError from './ModalError';
import {modifyCart} from '../../actions/cart';
import {BackHandler} from 'react-native';

function PaymentVisa(props) {
  const [loading, setLoading] = useState(false);
  const [visibleModalError, setVisibleModalError] = useState(false);
  console.log('props.data ', props.data.order.id);
  const [checkoutId, setCheckoutId] = useState(props.data.checkoutId);
  const [url, setUrl] = useState('');

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress1', async () => {
      try {
        onSubmit();
      } catch (error) {}

      return true;
    });
    return () => {
      BackHandler.removeEventListener('hardwareBackPress1');
      Navigation.registerBackHandlerListener();
    };
  }, []);

  let onSubmit = (completed = false) => {
    // if (!completed) {
    //   console.log("🚀 ~ file: PaymentVisa.js ~ line 50 ~ onSubmit ~ completed", completed)
    //   Navigation.pop();
    //   return;
    // }
    // let data = { resourcePath: checkoutId };
    setLoading(true);
    axios
      .post(
        `${API_ENDPOINT}/payment/status`,
        { resourcePath: props.data.checkoutId },
        {
          headers: {
            Authorization: `Bearer ${props.token}`,
          },
        },
      )
      .then((res) => {
        console.log('res ', res);
        setLoading(false);
        // showSuccess(res.data.message);
        // if (res.data.result === 'paymentSuccess') {
        props.rtl
          ? Navigation.navigateToHomeAr(true)
          : Navigation.navigateToHome(false);
        props.modifyCart([], 0);
        setTimeout(() => {
          showSuccess(I18n.t('Orders were successfully ordered'));
        }, 100);
        // }
      })
      .catch((error) => {
        console.log('errr ', error.response);
        setUrl(JSON.stringify(error.response));
        setVisibleModalError(true);
        if (!error.response) {
          //   showError(I18n.t('ui-networkConnectionError'));
          return;
        } else {
          //   showError(error.response.data.message);
        }
      });
  };

  return (
    // stopWave
    <Wrapper loading={loading}>
      <View flex stretch backgroundColor="white">
        <Header
          title={I18n.t('Follow up payment')}
          onBack={() => {
            onSubmit();
          }}
          backgroundColor="white"
        />
        <View stretch centerY>
          <Text size={7} color="black">{url}</Text>
        </View>
        <View flex stretch center>
          {!loading ? (
            <WebView
              useWebKit={true}
              style={{width: responsiveWidth(100)}}
              source={{uri: props.paymentMethod === 'APPLE_PAY' ? `https://www.yourcar-d.com/payment/ApplePay/${checkoutId}?en` 
              : `https://www.yourcar-d.com/SyartkAdmin/payment/${checkoutId}?en&${props.order.paymentMethod}` }} //`https://www.aliscafi.net/payment/${checkoutId}` }}
              startInLoadingState={false}
              enableApplePay={true}
              onNavigationStateChange={(res) => {
                console.log(
                  'onNavigationStateChange =======================',
                  res,
                );
                let uri = res.url;
                setUrl(res.url);
                if (uri.includes('SUCCESS?')) {
                  console.log(
                    '🚀 ~ file: PaymentVisa.js ~ line 109 ~ uri',
                    uri,
                  );
                  onSubmit(true);
                }
              }}
            />
          ) : (
            <View />
          )}
          <ModalError
            visible={visibleModalError}
            // isMada={props.paymentMethod === 'MADA'}
            changeState={() => {
              setVisibleModalError(false);
              Navigation.pop();
            }}
          />
        </View>
      </View>
    </Wrapper>
  );
}

const mapStateToProps = (state) => {
  return {
    rtl: state.lang.rtl,
    lang: state.lang.lang,
    token: state.auth.token,
    visitorToken: state.auth.visitorToken,
  };
};

export default connect(mapStateToProps, {modifyCart})(PaymentVisa);
