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
        <ScrollView flex stretch center ph={10}>
          <Image
            source={require('../../assets/images/logo.png')}
            width={80}
            height={15}
            resizeMode={'contain'}
            mv={15}
          />
          <Text bold size={8} stretch center color="secondary">
            {I18n.t('How to use the application')}
          </Text>
          <View
            height={0.15}
            m={10}
            backgroundColor={colors.grey}
            stretch
            center
          />
          <Text color={'#959595'} stretch size={7}>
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
