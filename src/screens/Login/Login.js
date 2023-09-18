/* eslint-disable radix */
import React, { Component } from 'react';
import {
  Form,
  Text,
  Input,
  Button,
  Navigation,
  View,
  Image,
  ScrollView,
  showError,
  Wrapper,
  Icon,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { validationSchema } from './validationLogin';
import { UserData } from '../../actions/authActions';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import Header from '../../components/Header';
import Indicator from '../../ui/Indicator';
import { facebookLogin, googleLogin } from '../../ui/Social';
// twitterSignIn
import appleAuth, {
  AppleButton,
  AppleAuthRequestScope,
  AppleAuthRequestOperation,
} from '@invertase/react-native-apple-authentication';
import Checkbox from '../../components/Checkbox';

import DeviceInfo from 'react-native-device-info';
import { Platform, Dimensions, StyleSheet } from 'react-native';
import colors from '../../ui/defaults/colors';
import CountryPicker from 'react-native-country-picker-modal';
import VersionCheck from 'react-native-version-check';

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      remember: true,
      loadingGoogle: false,
      loadingFacebook: false,
      loadingTwitter: false,
      loadingApple: false,
      isEmulator: false,
      countryModalVisible: false,
      countryCode: '966',
      countryKey: 'SA',
    };
  }

  componentWillMount() {
    if (Platform.OS === 'ios') {
      let parts = DeviceInfo.getSystemVersion().split('.');
      if (parseInt(parts[0]) >= 13) {
        this.setState({ isEmulator: true });
      }
    }
  }

  signIn = async () => {
    // start a login request
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: AppleAuthRequestOperation.LOGIN,
        requestedScopes: [
          AppleAuthRequestScope.EMAIL,
          AppleAuthRequestScope.FULL_NAME,
        ],
      });

      let data = {
        socialId: `ap${appleAuthRequestResponse.user}`,
        socialMediaType: 'APPLE',
      };
      if (appleAuthRequestResponse.email) {
        data.email = appleAuthRequestResponse.email;
      }
      // else {
      //   data.email = `ap${appleAuthRequestResponse.user}@apple.com`;
      // }
      data.name =
        appleAuthRequestResponse.fullName.givenName +
        ' ' +
        appleAuthRequestResponse.fullName.familyName;
      data.version = VersionCheck.getCurrentVersion();
      data.type = Platform.OS;
      if (appleAuthRequestResponse.identityToken) {
        this.setState({ loadingApple: true });
        this.onSubmitSocialMedia(data);
      } else {
        showError(I18n.t('Authentication problem with apple'));
      }
    } catch (error) {
      showError(I18n.t('Authentication problem with apple'));
    }
  };

  onSubmit = values => {
    this.setState({ loading: true });
    let data = { ...values };
    data.countryCode = this.state.countryCode;
    data.countryKey = this.state.countryKey;
    data.version = VersionCheck.getCurrentVersion();
    data.type = Platform.OS;
    axios
      .post(`${API_ENDPOINT}/signin`, data)
      .then(res => {
        this.props.UserData(res.data, this.state.remember);
        this.setState({ loading: false });
        Navigation.pop();
      })
      .catch(error => {
        this.setState({ loading: false });
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  onSubmitSocialMedia = values => {
    axios
      .post(`${API_ENDPOINT}/socialMedia`, values)
      .then(res => {
        this.setState({
          loadingFacebook: false,
          loadingGoogle: false,
          loadingApple: false,
          loadingTwitter: false,
        });
        this.props.UserData(res.data, true);
        Navigation.pop();
      })
      .catch(error => {
        this.setState({
          loadingFacebook: false,
          loadingGoogle: false,
          loadingApple: false,
          loadingTwitter: false,
        });
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  renderForm = ({ injectFormProps, handleSubmit }) => (
    <View stretch mt={6} mh={4}>
      <Input
        {...injectFormProps('phone')}
        phone
        label={I18n.t('mobile')}
        height={7}
        borderRadius={0}
        size={6.5}
        borderWidth={0.5}
        bc="#D9D9D9"
        rightItems={
          // <Icon
          //   name="mobile-alt"
          //   type={'FontAwesome5'}
          //   size={8}
          //   pr={5}
          //   color={colors.secondaryText}
          // />
          <View
            row
            mh={3}
            onPress={() => {
              this.setState({ countryModalVisible: true });
            }}>
            <Icon
              name="keyboard-arrow-down"
              type="MaterialIcons"
              color="thirdly"
              size={10}
              pt={1}
            />
            <View mh={0.5} />
            <Text color="thirdly" size={6}>
              {this.state.countryCode}
            </Text>
          </View>
        }
      />
      <Input
        {...injectFormProps('password')}
        label={I18n.t('password')}
        marginTop={6}
        height={7}
        borderRadius={0}
        size={6.5}
        borderWidth={0.5}
        bc="#D9D9D9"
        secure
        showSecureEye
      />
      <View flex stretch row spaceBetween>
        <View row stretch>
          <Checkbox
            status={this.state.remember ? true : false}
            color={'primaryText'}
            onPress={() => {
              this.setState({ remember: !this.state.remember });
            }}
          />
          <Text
            color={colors.primaryText}
            pb={2}
            bold
            size={6}
            onPress={() => {
              this.setState({ remember: !this.state.remember });
            }}>
            {I18n.t('Remember me')}
          </Text>
        </View>
      </View>

      <Button
        mt={5}
        title={I18n.t('enter')}
        ph={5}
        size={7}
        elevation={5}
        stretch
        backgroundColor={colors.primary}
        onPress={this.state.loading ? null : handleSubmit}
        processing={this.state.loading}
        center
      />

      <View stretch center mv={5}>
        <Text
          color={colors.thirdly}
          size={6.5}
          mt={-1}
          // mv={5}
          bold
          center
          onPress={() => {
            Navigation.push({
              name: 'ForgetPassword',
              passProps: {
                onDone: () => {
                  Navigation.pop();
                },
              },
            });
          }}>
          {I18n.t('Forgot your password ?')}
        </Text>
      </View>

      <Button
        title={I18n.t('noAccount')}
        color={'primary'}
        bw={1}
        bc="primary"
        ph={5}
        size={7}
        backgroundColor={'white'}
        stretch
        onPress={() =>
          Navigation.push({
            name: 'SignUp',
            passProps: {
              onDone: () => {
                Navigation.pop();
              },
            },
          })
        }
        center
      />
    </View>
  );

  render() {
    let {
      loadingFacebook,
      // loadingTwitter,
      loadingGoogle,
      loadingApple,
      isEmulator,
    } = this.state;
    return (
      <Wrapper
        loading={
          this.state.loading || loadingFacebook || loadingGoogle || loadingApple
        }>
        <View flex stretch backgroundColor="bg">
          <Header backgroundColor="white" small />
          <ScrollView stretch center backgroundColor={'bg'} pb={5}>
            <View center stretch backgroundColor="white" pb={10}>
              <Image
                source={require('../../assets/images/logo.png')}
                equalSize={30}
                resizeMode={'stretch'}
                mb={5}
                mh={10}
              />
            </View>
            <Text bold color="thirdly" mt={5}>
              {I18n.t('sign in')}
            </Text>
            <Form
              schema={{
                phone: '',
                password: '',
              }}
              onSubmit={this.onSubmit}
              render={this.renderForm}
              validationSchema={validationSchema}
            />
            <View stretch centerX ph={10} pv={8}>
              <View row stretch center>
                <View btw={3} bc={'#E3E3E3'} stretch mt={5} p={1} flex />
                <Text size={7} mh={8} mt={-2} bold>
                  {I18n.t('through')}
                </Text>
                <View btw={3} bc={'#E3E3E3'} stretch mt={5} p={1} flex />
              </View>
              {Platform.OS === 'ios' && isEmulator ? (
                <View stretch row mv={10} center>
                  {!loadingApple ? (
                    <AppleButton
                      style={styles.appleButton}
                      cornerRadius={5}
                      buttonStyle={AppleButton.Style.BLACK}
                      buttonType={AppleButton.Type.SIGN_IN}
                      onPress={() => this.signIn()}
                    />
                  ) : (
                    <Indicator />
                  )}
                </View>
              ) : null}
              <View row spaceBetween={false} stretch mv={8} center>
                <View
                  mr={6}
                  backgroundColor="white"
                  stretch
                  ph={13}
                  pv={3}
                  borderRadius={8}
                  bw={1}
                  bc="#E3E3E3"
                  center>
                  {loadingFacebook ? (
                    <Indicator size={12} />
                  ) : (
                    <Image
                      source={require('../../assets/images/faceIcon.png')}
                      equalSize={6}
                      resizeMode={'contain'}
                      onPress={() => {
                        facebookLogin(
                          data => {
                            this.setState({ loadingFacebook: true });
                            this.onSubmitSocialMedia({
                              ...data,
                              version: VersionCheck.getCurrentVersion(),
                              type: Platform.OS
                            });
                          },
                          error => {
                            showError(I18n.t('error'));
                          },
                        );
                      }}
                    />
                  )}
                </View>
                <View
                  backgroundColor="white"
                  stretch
                  ph={13}
                  pv={3}
                  borderRadius={8}
                  bw={1}
                  bc="#E3E3E3"
                  center>
                  {loadingGoogle ? (
                    <Indicator size={12} />
                  ) : (
                    <Image
                      source={require('../../assets/images/gmailIcon.png')}
                      equalSize={6}
                      resizeMode={'contain'}
                      onPress={() => {
                        googleLogin(
                          data => {
                            this.setState({ loadingGoogle: true });
                            this.onSubmitSocialMedia({
                              ...data,
                              version: VersionCheck.getCurrentVersion(),
                              type: Platform.OS
                            });
                          },
                          error => {
                            showError(I18n.t('error'));
                          },
                        );
                      }}
                    />
                  )}
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
        {this.state.countryModalVisible && (
          <CountryPicker
            visible={this.state.countryModalVisible}
            withFilter
            withCallingCode
            excludeCountries={['IL']}
            preferredCountries={['SA', 'EG']}
            onSelect={country => {
              this.setState({
                countryCode: `${country.callingCode}`,
                countryKey: `${country.cca2}`,
              });
            }}
            onClose={() => {
              this.setState({ countryModalVisible: false });
            }}
          />
        )}
      </Wrapper>
    );
  }
}

const styles = StyleSheet.create({
  appleButton: {
    width: Dimensions.get('screen').width * 0.88,
    height: 60,
    margin: 10,
    backgroundColor: 'black',
  },
});

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
    country: state.auth.country,
  };
};

export default connect(mapStateToProps, { UserData })(Login);
