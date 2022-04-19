import React from 'react';
import { View, Image, ScrollView, Text, Wrapper } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';
const Steps = (props) => {
    const { company, rtl } = props;
    return (
        <Wrapper>
            <View flex stretch backgroundColor="bg">
                <Header
                    backgroundColor="white"
                    title={I18n.t('importSteps')}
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
                    {company.StepsToImportCar.length > 0 ? (
                        company.StepsToImportCar.map((item, index) => (
                            <View stretch mt={4} row>
                                <View stretch>
                                    <Text pt={0.5} color="thirdly" size={6.5}>{rtl ? ` - ${index + 1}` : `${index + 1} - `}</Text>
                                </View>
                                <View flex stretch>
                                    <Text color={'secondaryText'} stretch size={6.5}>
                                        {typeof item === 'string' ? item : rtl ? item.ar : item.en}
                                    </Text>
                                </View>
                            </View>
                        ))
                    ) : company.StepsToImportCar ? (
                        <Text color={'secondaryText'} stretch size={6.5}>
                            {company.StepsToImportCar}
                        </Text>
                    ) : null}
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

export default connect(mapStateToProps, {})(Steps);
