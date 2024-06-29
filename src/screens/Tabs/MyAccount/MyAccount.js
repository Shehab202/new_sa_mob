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
  showError,
} from '../../../ui';
import { connect } from 'react-redux';
import Header from '../../../components/Header';
import I18n from 'react-native-i18n';
import ModalLogin from '../../../components/Modal/ModalLogin';
import ModalDelete from '../../../components/Modal/ModalDelete';
import { Linking, Platform } from 'react-native';
import axios from 'axios';
import { API_ENDPOINT } from '../../../configs';
import { logout } from '../../../actions/authActions';
import Indicator from '../../../ui/Indicator';

function MyAccount(props) {
  const { token, user, company } = props;
  const [visibleModalLogin, setVisibleModalLogin] = useState(false);
  const [modalDeleteAccount, setModalDeleteAccount] = useState(false);
  const [loadingDel, setLoadingDel] = useState(false);

  let deleteAccount = () => {
    setLoadingDel(true);
    axios.delete(`${API_ENDPOINT}/account`, {
      headers: {
        'Authorization': `Bearer ${props.token}`
      }
    }).then(res => {
      setLoadingDel(false);
      props.logout();
    }).catch(error => {
      console.log("ERROR:::::: ", error);
      setLoadingDel(false);
      if (!error.response) {
        showError(I18n.t('ui-networkConnectionError'));
        return;
      } else if (Array.isArray(error.response.data.errors)) {
        showError(error.response.data.errors[0].msg);
      } else {
        showError(error.response.data.errors);
      }
    })
  }

  return (
    // stopWave
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header hideBack showMenu showSearch showCart backgroundColor="white" />
        <ScrollView flex stretch>
          <View stretch center>
            <View stretch center pb={8} backgroundColor="white">
              <Image
                source={require('../../../assets/images/logo.png')}
                height={18}
                width={80}
                resizeMode="contain"
              />
            </View>
          </View>
          {token ? (
            <View stretch mh={5} center pv={3}>
              <Text color="primary" bold size={7}>
                {user.name}
              </Text>
              <Text color="secondaryText" size={6} mt={-2}>
                {user.email}
              </Text>
            </View>
          ) : null}

          {token ? <View stretch mh={25} btw={1} bc="#E2E2E2" mt={2} mb={4} /> : null}


          <View stretch mb={5} mh={4} mt={!token ? 4 : 0}>

            <View
              row
              spaceBetween
              backgroundColor="white"
              ph={5}
              pv={3}
              mv={2}
              stretch
              flex
              onPress={() => {
                token ? Navigation.push('EditProfile') : setVisibleModalLogin(true);
              }}>
              <Text color="primaryText" bold size={7} mt={-1}>{`${I18n.t(
                'Edit profile',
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
              ph={5}
              pv={3}
              mv={1}
              stretch
              flex
              onPress={() => {
                token
                  ? Navigation.push('AddressesList')
                  : setVisibleModalLogin(true);
              }}>
              <Text color="primaryText" bold size={7} mt={-1}>{`${I18n.t(
                'Address list',
              )}`}</Text>
              <Icon
                type={'MaterialIcons'}
                name={'keyboard-arrow-right'}
                flip
                size={12}
              />
            </View>

            {token ? <View
              row
              spaceBetween
              backgroundColor="white"
              ph={5}
              pv={3}
              mv={2}
              stretch
              flex
              onPress={() => {
                setModalDeleteAccount(true);
              }}>
              <Text color="thirdly" bold size={7} mt={-1}>{`${I18n.t(
                'deleteAccount',
              )}`}</Text>
              <Icon
                type={'MaterialIcons'}
                name={'delete'}
                flip
                color={"thirdly"}
                size={12}
              />
              {loadingDel ? <View style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }} center>
                <Indicator />
              </View> : null}
            </View> : null}

          </View>
          <ModalLogin
            visible={visibleModalLogin}
            changeState={() => {
              setVisibleModalLogin(false);
            }}
          />

          <ModalDelete
            visible={modalDeleteAccount}
            title={I18n.t('sureDeleteAccount')}
            changeState={() => {
              setModalDeleteAccount(false);
            }}
            onDone={() => {
              setModalDeleteAccount(false);
              deleteAccount();
            }} />
        </ScrollView>
        <View stretch center style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} mb={5}>
          <Text color="secondaryText" size={6}>{`v${Platform.OS === 'ios' ? company.iosVersion : company.androidVersion}`}</Text>
        </View>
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
  { logout },
)(MyAccount);
