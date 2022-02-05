import React from 'react';
import { View, Image, ScrollView, Text, Wrapper } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';

const AdditionalDetails = (props) => {
    return (
        <Wrapper>
            <Header title={props.title} />
            <ScrollView flex stretch backgroundColor='bg' pt={4} ph={5}>
                <Text color="secondaryText" size={6.5}>{props.details}</Text>
            </ScrollView>
        </Wrapper>
    );
}

const mapStateToProps = (state) => {
    return {
        company: state.company.company,
        rtl: state.lang.rtl,
    };
};

export default connect(mapStateToProps, {})(AdditionalDetails);