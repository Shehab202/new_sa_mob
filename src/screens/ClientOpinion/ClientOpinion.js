import React, { useEffect, useState } from 'react';
import { View, Image, ScrollView, Text, Wrapper, List, Icon, Button, showSuccess } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';
import { API_ENDPOINT } from '../../configs';
import moment from 'moment';
import ModalClientOpinion from '../../components/Modal/ModalClientOpinion';
import ModalLogin from '../../components/Modal/ModalLogin';

const Row = (props) => {
    return (
        <View stretch mb={4} mh={4} backgroundColor='white' ph={5} pv={4}>
            <Text color="thirdly" size={7} mt={-1} bold>{props.data.user.name}</Text>
            <Text color="secondaryText" size={5.5} mt={-1}>{moment(props.data.createdAt).format('DD/MM/YYYY - hh:mm A')}</Text>
            <Text color="secondaryText" size={6.5}>{props.data.opinion}</Text>
        </View>
    );
}

const ClientOpinion = (props) => {
    const { company, rtl } = props;
    const [modalOpinionVisible, setModalOpininonVisible] = useState(false);
    const [modalLoginVisible, setModalLoginVisible] = useState(false);
    return (
        <Wrapper>
            <View flex stretch backgroundColor="bg">
                <Header
                    backgroundColor="white"
                    title={I18n.t('clientOpinions')}
                />
                <View flex stretch style={{ flexGrow: 1 }}>
                    <List
                        flatlist
                        backgroundColor="transparent"
                        pb={5}
                        pt={5}
                        refreshControl={props.opList}
                        // idPathInData={'id'}
                        rowRenderer={(data, index) =>
                            <Row
                                data={data}
                                index={index}
                            />}
                        apiRequest={{
                            url: `${API_ENDPOINT}/clientOpinion`,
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
                    />
                </View>
                <View stretch style={{ justifyContent: 'flex-end' }}>
                    <Button
                        title={I18n.t('writeYourOpinion')}
                        stretch
                        mh={4}
                        height={7}
                        mb={6} mt={5}
                        bw={0}
                        onPress={() => {
                            if (!props.token) {
                                setModalLoginVisible(true);
                            }
                            else {
                                setModalOpininonVisible(true);
                            }
                        }}
                    />
                </View>
            </View>
            <ModalClientOpinion
                visible={modalOpinionVisible}
                changeState={() => {
                    setModalOpininonVisible(false);
                }}
                onDone={() => {
                    setModalOpininonVisible(false);
                    showSuccess(I18n.t('opinionSentSuccessfully'));
                }}
            />
            <ModalLogin
                visible={modalLoginVisible}
                changeState={() => {
                    setModalLoginVisible(false);
                }} />
        </Wrapper>
    );
};
const mapStateToProps = (state) => {
    return {
        company: state.company.company,
        rtl: state.lang.rtl,
        opList: state.list.opList,
        token: state.auth.token
    };
};

export default connect(mapStateToProps, {})(ClientOpinion);
