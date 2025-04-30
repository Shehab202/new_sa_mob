import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../../Assets/Images';
import { Button, Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Text } from '../../../Components';
import { API_ENDPOINT1, API_PAYMENT, APPLINK, PHONE_REG_EXP, WEB_LINK } from '../../../configs';
import { clearCart, setPaymentMethod } from '../../../Redux/cart';
import { refresh } from '../../../Redux/list';
import { createCarOrderApi, getCarForCartApi, getCarOrderDetailApi } from '../../../Utils/api';
import colors from '../../../Utils/colors';
import defaultStyles from '../../../Utils/defaultStyles';
import { lineScale, responsiveFontSize, scale, scaledHeight, scaledWidth } from '../../../Utils/responsiveUtils';
import ShowMessage from '../../../Utils/ShowMessage';
import WebView from 'react-native-webview';

const GatewayPayment = (props) => {
    const { data } = props.route.params || {};
    const { t, i18n } = useTranslation();
    const { rtl } = useSelector(state => ({
        rtl: state.lang.rtl,
    }));
    const [loading, setLoading] = useState(false);
    const [hideView, setHideView] = useState(false);

    const html =
        `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>
        <style>
            body {
                background-color: white;
            }
        </style>
        <body>
            <form
                action="${APPLINK}"
                class="paymentWidgets"
                data-brands="${data.payment.method.gateway}"></form>
            <script> 
                {
                    var wpwlOptions = {
                        style: "card",
                        locale: "${rtl ? "ar" : "en"}",
                        applePay: {
                            merchantIdentifier: "merchant.live.syartak",
                    }
                };

                }
            </script>
            <script src="${API_PAYMENT}/v1/paymentWidgets.js?checkoutId=${data.payment.checkoutId}"></script>
        </body>
    </html>`;

    // console.log("HTML::: ", html);

    const onPaymentSuccess = () => {
        setHideView(true);
        setLoading(true);
        getCarOrderDetailApi(data.id).then(res => {
            console.log("CAR ORDER DETAILS:::: ", res);
            if (res.data.payment.transactionCompleted && res.data.status.id !== "PAYMENT_FAILED") {
                setLoading(false);
                props.navigation.navigate('OrderConfirmedModal', { fromGateway: true });
                return;
            }
            // ShowMessage(res.data.status.name, 'fail');
            // setTimeout(() => {
            //     setLoading(false);
            //     props.navigation.pop();
            // }, 100);
            setLoading(false);
            props.navigation.navigate('PaymentFailedModal', { fromGateway: true });
        }).catch(error => {
            console.log("ERROR ORDER::: ", error);
            // ShowMessage(error, 'fail');
            // setTimeout(() => {
            //     setLoading(false);
            //     props.navigation.pop();
            // }, 100);
            setLoading(false);
            props.navigation.navigate('PaymentFailedModal', { fromGateway: true });
        })
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.statusBarPrimary }}>
            <Header title={t('confirmPayment')} navigation={props.navigation} />
            <View style={{ flex: 1, backgroundColor: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20, overflow: "hidden" }}>
                {hideView ? null : <WebView style={{ width: scaledWidth(90), alignSelf: 'center' }} showsVerticalScrollIndicator={false} javaScriptEnabled={true} originWhitelist={['*']}
                    enableApplePay={true} useWebKit={true} automaticallyAdjustContentInsets={false}
                    renderLoading={<LottieLoading style={{ flex: 1 }} loading={loading} />}
                    source={{ uri: `${WEB_LINK}/api/payment/form?checkoutId=${data.payment.checkoutId}&brands=${data.payment.method.gateway}&language=${rtl ? "ar" : "en"}&redirectTo=${WEB_LINK}` }}
                    onNavigationStateChange={(event) => {
                        console.log("EVENT CHANGE:::: ", event.url);
                        if (event.url.includes(WEB_LINK) && !event.url.includes("redirectTo")
                            && !event.url.includes('redirectUrl') && !event.url.includes('shopOrigin')) {
                            onPaymentSuccess();
                        }
                    }}
                    onError={(error) => console.log("ERROR URL ::: ", error)}
                    onLoadStart={() => {
                        setLoading(true);
                    }}
                    onLoadEnd={() => {
                        setLoading(false);
                    }} />}
                {hideView && loading ? <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <LottieLoading style={{ flex: 1 }} loading={loading} />
                </View> : null}
            </View>
        </View>
    );
}

export default GatewayPayment;