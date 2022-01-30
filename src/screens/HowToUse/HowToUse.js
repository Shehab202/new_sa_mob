import React from 'react';
import {View, Image, ScrollView, Text, Wrapper} from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import {connect} from 'react-redux';
const HowToUse = (props) => {
  const {company, rtl} = props;
  return (
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header
          backgroundColor="white"
          title={I18n.t('Instructions for use')}
        />
        <ScrollView flex stretch center ph={8}>
          <Image
            source={require('../../assets/images/logo.png')}
            equalSize={30}
            resizeMode={'stretch'}
            mv={8}
          />
          <Text bold size={7} center color="primaryText">
            {I18n.t('How to use the application')}
          </Text>
          <View
            btw={1} bc="#E2E2E2"
            mh={15} mt={8} pb={6}
            stretch
          />
          <Text color={'secondaryText'} bold stretch size={6.5}>
            {company.instructionsForUse
              ? company.instructionsForUse.ar
                ? rtl
                  ? company.instructionsForUse.ar
                  : company.instructionsForUse.en
                : company.instructionsForUse
              : ''}
          </Text>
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

export default connect(mapStateToProps, {})(HowToUse);
