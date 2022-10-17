import React from 'react';
import { View, Image, ScrollView, Text, Wrapper } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';
const WhoAreWe = (props) => {
    const { company, rtl } = props;
    return (
        <Wrapper>
            <View flex stretch backgroundColor="bg">
                <Header
                    backgroundColor="white"
                    title={I18n.t('whoAreWe')}
                />
                <ScrollView flex stretch center ph={8}>
                    <Image
                        source={require('../../assets/images/logo.png')}
                        equalSize={30}
                        resizeMode={'stretch'}
                        mv={8}
                    />
                    {/* <Text bold size={7} center color="primaryText">
                        {I18n.t('How to use the application')}
                    </Text> */}
                    <View
                        btw={1} bc="#E2E2E2"
                        mh={15} mt={3} pb={2}
                        stretch
                    />
                    {company.aboutUs && company.aboutUs.length > 0 ? company.aboutUs.map((item, index) => (
                        <View stretch mb={6}>
                            <Text color="primary" bold size={7.5} style={{ textAlign: rtl ? 'right' : 'left' }}>{typeof item.title === 'object' ? rtl ? item.title.ar : item.title.en : item.title}</Text>
                            <Text
                                color={'secondaryText'}
                                bold
                                mt={4}
                                size={6.5}
                                style={{ textAlign: rtl ? 'right' : 'left' }}>
                                {typeof item.description === 'object' ? rtl ? item.description.ar : item.description.en : item.description}
                            </Text>
                        </View>
                    )) : <Text
                        color={'secondaryText'}
                        bold
                        size={6.5}
                        style={{ textAlign: rtl ? 'right' : 'left' }}>
                        {company.aboutUs
                            ? company.aboutUs.ar
                                ? rtl
                                    ? company.aboutUs.ar
                                    : company.aboutUs.en
                                : company.aboutUs
                            : ''}
                    </Text>}
                </ScrollView>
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

export default connect(mapStateToProps, {})(WhoAreWe);
