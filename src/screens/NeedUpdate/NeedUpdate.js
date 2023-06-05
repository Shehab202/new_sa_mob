import React from 'react';
import { View, Image, ScrollView, Text, Wrapper } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';
import ModalNeedUpdate from '../../components/Modal/ModalNeedUpdate';
import { BackHandler } from 'react-native';
const NeedUpdate = (props) => {
    const { company, rtl } = props;
    return (
        <Wrapper>
            <View flex stretch backgroundColor="bg">
                <ModalNeedUpdate visible={true} changeState={(v) => {
                    BackHandler.exitApp();
                }} />
            </View>
        </Wrapper>
    );
};
const mapStateToProps = (state) => {
    return {
        company: state.company.company,
        rtl: state.lang.rtl,
    };
};

export default connect(mapStateToProps, {})(NeedUpdate);
