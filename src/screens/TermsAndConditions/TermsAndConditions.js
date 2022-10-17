import React from 'react';
import {View, Image, ScrollView, Text, Wrapper} from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import {connect} from 'react-redux';
const TermsAndConditions = (props) => {
  const {company, rtl} = props;
  return (
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header backgroundColor="white" title={I18n.t('Privacy policy')} />
        <ScrollView flex stretch center ph={10}>
          <Image
            source={require('../../assets/images/logo.png')}
            width={80}
            height={15}
            resizeMode={'contain'}
            mv={15}
          />
          <View
            height={0.15}
            m={10}
            backgroundColor={colors.grey}
            stretch
            center
          />
          {company.privacy && company.privacy.length > 0 ? company.privacy.map((item, index) => (
            <View stretch mb={6}>
              <Text stretch color="primary" size={7.5}>{typeof item.title === 'object' ? rtl ? item.title.ar : item.title.en : item.title}</Text>
              <Text stretch color="#959595" size={6.5} mt={4}>{typeof item.description === 'object' ? rtl ? item.description.ar : item.description.en : item.description}</Text>
            </View>
          )) : <Text stretch color={'#959595'} size={7}>
            {company.privacy
              ? company.privacy.ar
                ? rtl
                  ? company.privacy.ar
                  : company.privacy.en
                : company.privacy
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

export default connect(mapStateToProps, {})(TermsAndConditions);
