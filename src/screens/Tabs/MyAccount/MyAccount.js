/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Wrapper,
  Image,
  ScrollView,
  Icon,
  Text,
  Navigation,
} from '../../../ui';
import { connect } from 'react-redux';
import Header from '../../../components/Header';
import I18n from 'react-native-i18n';
import ModalLogin from '../../../components/Modal/ModalLogin';
import { Linking } from 'react-native';

function MyAccount(props) {
  const { token, user, company } = props;
  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  return (
    // stopWave
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header hideBack showMenu showSearch showCart backgroundColor="white" />
        <View style={{
          position: 'absolute', bottom: 10, right: props.rtl ? undefined : 20,
          left: props.rtl ? 20 : undefined, zIndex: 201
        }}>
          <View circleRadius={18} center backgroundColor="#6ED27C" elevation={4} onPress={() => {
            Linking.openURL('whatsapp://send?phone=' + company.whatsappNumber);
          }}>
            <Icon name="whatsapp" type="FontAwesome" size={14} color="white" />
          </View>
        </View>
        <ScrollView flex stretch>
          <View stretch center>
            <View stretch center pv={10} backgroundColor="white">
              <Image
                source={ require('../../../assets/images/logo.png')}
                height={14}
                width={80}
                resizeMode="contain"
              />
            </View>
          </View>
          {token ? (
            <View stretch mh={5} center  pv={4} mt={5}>
              <Text color="#2D2D2D" bold size={8}>
                {user.name}
              </Text>
              <Text color="grey" size={8}>
                {user.email}
              </Text>
            </View>
          ) : null}


          <View stretch mv={10} mh={5}>
            <View
              row
              spaceBetween
              backgroundColor="white"
              p={5}
              mv={5}
              stretch
              flex
              onPress={() => {
                token
                  ? Navigation.push('AddressesList')
                  : setVisibleModalLogin(true);
              }}>
              <Text color="secondary"  bold>{`${I18n.t(
                'Address list',
              )}`}</Text>
              <Icon
                type={'MaterialIcons'}
                name={'keyboard-arrow-right'}
                flip
                size={12}
              />
            </View>
            <View
              row
              spaceBetween
              backgroundColor="white"
              p={5}
              mv={5}
              stretch
              flex
              onPress={() => {
                Navigation.push('HowToUse');
              }}>
              <Text color="secondary"  bold>{`${I18n.t(
                'Instructions for use',
              )}`}</Text>
              <Icon
                type={'MaterialIcons'}
                name={'keyboard-arrow-right'}
                flip
                size={12}
              />
            </View>
            <View
              row
              spaceBetween
              p={5}
              backgroundColor="white"
              mv={5}
              stretch
              flex
              onPress={() => {
                Navigation.push('TermsAndConditions');
              }}>
              <Text color="secondary"  bold>{`${I18n.t(
                'Privacy policy',
              )}`}</Text>
              <Icon
                type={'MaterialIcons'}
                name={'keyboard-arrow-right'}
                flip
                size={12}
              />
            </View>
          </View>
          <ModalLogin
            visible={visibleModalLogin}
            changeState={() => {
              setVisibleModalLogin(false);
            }}
          />
        </ScrollView>
      </View>
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    token: state.auth.token,
    user: state.auth.user,
    rtl: state.lang.rtl,
    company: state.company.company,
  };
};

export default connect(
  mapStateToProps,
  {},
)(MyAccount);
