/* eslint-disable radix */
/* eslint-disable react-native/no-inline-styles */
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
  responsiveHeight,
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
    axios
      .post(`${API_ENDPOINT}/signin`, values)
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
    <View stretch ph={1} mt={10} mh={5}>
      <Input
        {...injectFormProps('phone')}
        placeholder={I18n.t('mobile')}
        phone
        backgroundColor="white"
        rightItems={
          <Icon
            name="mobile-alt"
            type={'FontAwesome5'}
            size={10}
            pr={5}
            color={colors.grey}
          />
        }
      />
      <Input
        {...injectFormProps('password')}
        placeholder={I18n.t('password')}
        backgroundColor="white"
        secure
        showSecureEye
      />
      <View flex stretch row spaceBetween>
        <View  row stretch>
          <Checkbox
            status={this.state.remember ? true : false}
            color={"secondary"}
            onPress={() => {
              this.setState({ remember: !this.state.remember });
            }}
          />
          <Text
            color={colors.secondary}
            pv={3}
            onPress={() => {
              this.setState({ remember: !this.state.remember });
            }}>
            {I18n.t('Remember me')}
          </Text>
        </View>
          <Text
            color={colors.primary}
            size={this.props.rtl ? 7 : 6}
            mv={5}
            bold
            stretch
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
        linearBackgroundGradient={true}
        mt={5}
        title={I18n.t('enter')}
        ph={5}
        size={8}
        elevation={5}
        stretch
        backgroundColor={colors.secondary}
        onPress={this.state.loading ? null : handleSubmit}
        processing={this.state.loading}
        center
      />

      <Button
        mt={10}
        title={I18n.t('noAccount')}
        ph={5}
        size={7}
        backgroundColor={colors.primary}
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
          <Header backgroundColor="white" />
          <ScrollView stretch center backgroundColor={'bg'} pb={5}>
            <View center stretch backgroundColor="white" pb={10}>
              <Image
                source={require('../../assets/images/logo.png')}
                stretch
                height={10}
                resizeMode={'contain'}
                mv={5} mh={10}
              />
            </View>
            <Text bold color="secondary" mt={5}>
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
            <View stretch centerX mt={10} p={10}>
              <View row stretch center>
                <View btw={3} bc={'#F2F2F2'} stretch mt={5} p={1} flex />
                <Text size={8} mh={8} bold>
                  {I18n.t('through')}
                </Text>
                <View btw={3} bc={'#F2F2F2'} stretch mt={5} p={1} flex />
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
              <View row spaceBetween={false} stretch mv={10} center>
                <View ml={5}>
                  {loadingFacebook ? (
                    <Indicator size={12} />
                  ) : (
                      <Image
                        source={require('../../assets/images/facebook.png')}
                        width={30}
                        height={12}
                        resizeMode={'contain'}
                        onPress={() => {
                          facebookLogin(
                            data => {
                              this.setState({ loadingFacebook: true });
                              this.onSubmitSocialMedia({
                                ...data,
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
                <View>
                  {loadingGoogle ? (
                    <Indicator size={12} />
                  ) : (
                      <Image
                        source={require('../../assets/images/google.png')}
                        width={30}
                        height={12}
                        resizeMode={'contain'}
                        onPress={() => {
                          googleLogin(
                            data => {
                              this.setState({ loadingGoogle: true });
                              this.onSubmitSocialMedia({
                                ...data,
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

export default connect(
  mapStateToProps,
  { UserData },
)(Login);
