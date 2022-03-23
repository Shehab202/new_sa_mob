/* eslint-disable no-shadow */
/* eslint-disable radix */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { View, Text, Navigation, Icon, Image, showInfo, SoundEffect, responsiveWidth, showError, showSuccess } from '../ui';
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

const ProductItemCart = props => {
    const { home, rtl, data, openOfferModal, user, token, cartProducts, modifyCart } = props;

    const [modalRemoveFromCart, setModalRemoveFromCart] = useState(false);
    const [count, setCount] = useState(data.quantity);

    let removeFromCart = () => {
        let index = cartProducts.findIndex(x => x.id === data.id);
        let prods = cartProducts.slice();
        if (index !== -1) {
            prods.splice(index, 1);
        }
        modifyCart(prods, 0);
    }

    let editCart = (quantity) => {
        setCount(quantity);
        let index = cartProducts.findIndex(x => x.id === data.id);
        let prods = cartProducts.slice();
        if (index !== -1) {
            prods[index] = { ...prods[index], quantity: quantity, price: data.product.priceAfterOffer * quantity };
        }
        modifyCart(prods, 0);
    }

    return (
        <View flex stretch mh={4} mt={5} backgroundColor="white" row borderRadius={2}>
            <Image source={{ uri: `${API_ENDPOINT}${data.product.image}` }} equalSize={28} resizeMode="contain" />
            <View style={{ position: 'absolute', left: rtl ? 3 : undefined, right: rtl ? undefined : 3, top: 3, zIndex: 401 }} circleRadius={6} center
                backgroundColor='#D8D8D8' onPress={() => {
                    setModalRemoveFromCart(true);
                }}>
                <Icon name="close" type="AntDesign" color="primaryText" size={8} />
            </View>
            <View flex stretch center row>
                <View flex stretch centerY mh={3}>
                    <Text bold size={6.5}>{data.product.name}</Text>
                    <Text size={6} color="secondaryText" mt={-2}>{data.product.brand.name}</Text>
                    <Text color="secondary" size={6} bold mt={-2}>{`${data.product.priceAfterOffer} ${I18n.t("EG")}`}</Text>
                </View>
                {/* <View stretch center mh={4} pv={2}>
                    <View center circleRadius={6} backgroundColor="#D8D8D8" onPress={() => {
                        editCart(count + 1);
                    }}>
                        <Icon name="plus" type="Entypo" color="primaryText" size={8} />
                    </View>
                    <View center mv={2}>
                        <Text color="secondaryText" bold size={6.5} mt={-1}>{count}</Text>
                    </View>
                    <View center circleRadius={6} backgroundColor="#D8D8D8" onPress={() => {
                        if (count - 1 <= 0) {
                            setModalRemoveFromCart(true);
                        }
                        else {
                            editCart(count - 1);
                        }
                    }}>
                        <Icon name="minus" type="Entypo" color="primaryText" size={8} />
                    </View>
                </View> */}
            </View>
            <ModalDelete
                visible={modalRemoveFromCart}
                changeState={() => {
                    setModalRemoveFromCart(false);
                }}
                title={I18n.t('sureRemoveFromCart')}
                onDone={() => {
                    setModalRemoveFromCart(false);
                    removeFromCart();
                }}
            />
        </View>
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
    };
};

export default connect(
    mapStateToProps,
    { modifyCart, refreshList },
)(ProductItemCart);