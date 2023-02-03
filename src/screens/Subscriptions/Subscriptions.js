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

function Subscriptions(props) {
    const [totalCount, setTotalCount] = useState(0);
    const [grid, setGrid] = useState(false);

    useEffect(() => { }, []);

    return (
        // stopWave
        <Wrapper>
            <View flex stretch backgroundColor="bg">
                <Header backgroundColor="white" title={I18n.t('followedOffers')} />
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
                        {totalCount && totalCount > 0 ? <ResultShow count={totalCount} mh={4} mt={2} mb={grid ? 2 : 0} /> : null}
                        <List
                            flatlist
                            backgroundColor="transparent"
                            pt={4}
                            columns={grid ? 2 : undefined}
                            key={grid ? 'gridView' : 'listView'}
                            style={grid ? {} : { marginHorizontal: moderateScale(4) }}
                            refreshControl={props.subList}
                            idPathInData={'id'}
                            rowRenderer={(data, index) => grid ? <ProductItemGrid data={data.product} cat={true} home={true} subscription={true} id={data.id} index={index} />
                                : <ProductItem data={data.product} subscription={true} id={data.id} cat={true} index={index} />}
                            apiRequest={{
                                url: `${API_ENDPOINT}/subscription?user=${props.user.id}`,
                                params: {},
                                responseResolver: response => {
                                    if (response.data) {
                                        setTotalCount(response.data.totalCount);
                                    }
                                    return {
                                        data: response.data.data,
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
