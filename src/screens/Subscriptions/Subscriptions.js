/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
    View,
    Wrapper,
    Icon,
    ScrollView,
    List,
    DatePicker,
    Text,
    Image,
    Navigation,
    Input,
    moderateScale,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import Header from '../../components/Header'
import { API_ENDPOINT } from '../../configs';
import moment from 'moment';
import { Linking } from 'react-native';
import { ResultShow } from '../../components/ResultShow';
import ProductItemGrid from '../../components/ProductItemGrid';
import ProductItem from '../../components/ProductItem';
import colors from '../../ui/defaults/colors';
import ModalSendOffer from '../../components/Modal/ModalSendOffer';
import ModalFollowOffers from './ModalFollowOffers';

function Subscriptions(props) {
    const [totalCount, setTotalCount] = useState(0);
    const [grid, setGrid] = useState(false);

    const [modalSendOfferVisible, setModalSendOfferVisible] = useState({ visible: false, brand: null, classId: null, carType: null, model: null, phone: null, prodId: null });

    useEffect(() => { }, []);

    return (
        // stopWave
        <Wrapper>
            <View flex stretch backgroundColor="bg">
                <Header backgroundColor="white" title={I18n.t('followedOffers')} />
                <View stretch center>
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
                            setModalSendOfferVisible({ visible: true, brand: null, classId: null, carType: null, model: null, phone: null, prodId: null });
                        }}>
                        <Text color="white" ph={3} center size={6} mt={-2}>
                            {I18n.t('sendOtherOffers')}
                        </Text>
                    </View>
                </View>
                <View flex stretch>
                    <View stretch>
                        <View row backgroundColor={colors.white} mt={4} ph={3} mh={4}>
                            <View
                                pv={4}
                                ph={3}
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
                                pv={4}
                                ph={3}
                                center
                                onPress={() => {
                                    setGrid(true);
                                }}>
                                <Icon
                                    type={'MaterialCommunityIcons'}
                                    name={'grid-large'}
                                    color={grid ? colors.thirdly : 'secondaryText'}
                                    size={11}
                                />
                            </View>
                        </View>
                    </View>
                    <View flex stretch centerX>
                        {/* {totalCount && totalCount > 0 ? <ResultShow count={totalCount} mh={4} mt={2} mb={grid ? 2 : 0} /> : null} */}
                        <List
                            flatlist
                            backgroundColor="transparent"
                            pt={4}
                            columns={grid ? 2 : undefined}
                            key={grid ? 'gridView' : 'listView'}
                            style={grid ? {} : { marginHorizontal: moderateScale(4) }}
                            refreshControl={props.subList}
                            idPathInData={'id'}
                            rowRenderer={(data, index) => grid ? <ProductItemGrid data={data.product} cat={true} home={true} subscription={true} id={data.id ? data.id : data._id} index={index}
                                openOfferModal={(phone, brand, pClass, carType, model, prodId) => {
                                    setModalSendOfferVisible({ visible: true, brand: brand, classId: pClass, carType: carType, model: model, phone: phone, prodId: prodId });
                                }} />
                                : <ProductItem data={data.product} subscription={true} id={data.id ? data.id : data._id} cat={true} index={index} openOfferModal={(phone, brand, pClass, carType, model, prodId) => {
                                    setModalSendOfferVisible({ visible: true, brand: brand, classId: pClass, carType: carType, model: model, phone: phone, prodId: prodId });
                                }} />}
                            apiRequest={{
                                url: `${API_ENDPOINT}/subscription?user=${props.user.id}&all=true`,
                                params: {},
                                responseResolver: response => {
                                    let _data = [];
                                    if (response.data) {
                                        console.log("RESPONSE DATA::: ", response)
                                        _data = response.data.data.filter(x => x.product);
                                        // console.log("RESPONSE::::: ", _data);
                                        // setTotalCount(response.data.totalCount);
                                        setTotalCount(_data ? _data.length : 0);
                                    }
                                    return {
                                        data: _data ? _data : [],
                                        pageCount: response.data.pageCount,
                                    };
                                },
                                onError: () => {
                                    I18n.t('ui-error-happened');
                                },
                            }}
                            noResultsLabel={I18n.t('No products')}
                        />
                    </View>
                </View>
                <ModalFollowOffers
                    visible={modalSendOfferVisible.visible}
                    changeState={() => {
                        setModalSendOfferVisible({ visible: false, brand: null, classId: null, carType: null, model: null, phone: null, prodId: null });
                    }}
                    onDone={() => {
                        setModalSendOfferVisible({ visible: false, brand: null, classId: null, carType: null, model: null, phone: null, prodId: null });
                    }}
                />
            </View>
        </Wrapper>
    );
}

const mapStateToProps = state => {
    return {
        user: state.auth.user,
        token: state.auth.token,
        rtl: state.lang.rtl,
        company: state.company.company,
        subList: state.list.subList
    };
};

export default connect(
    mapStateToProps,
    {},
)(Subscriptions);
