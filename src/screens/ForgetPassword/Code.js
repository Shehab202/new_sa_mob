/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import { Keyboard } from 'react-native';
import { Text, View, showError, Button, moderateScale, responsiveWidth, responsiveHeight } from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import CodeInput from 'react-native-confirmation-code-input';
import colors from '../../ui/defaults/colors';

class CodeSent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      code: '',
      timer: '00 : 40',
      loadingReSend: false,
    };
    this.setIntervalID = null;
  }

  componentWillMount() {
    this.intervalCode();
  }
  componentWillUnmount() {
    if (this.setIntervalID) {
      clearInterval(this.setIntervalID);
    }
    this.setState({ timer: '00 : 40' });
  }

  intervalCode() {
    let time = 40;
    this.setIntervalID = setInterval(() => {
      if (time <= 0) {
        this.setState({ timer: '' });
        clearInterval(this.setIntervalID);
      } else {
        this.setState({ timer: `00 : ${time < 10 ? 0 : ''}${time}` });
      }
      time--;
    }, 1000);
  }

  onSubmit = () => {
    Keyboard.dismiss();
    this.setState({ loading: true });
    // this.props.onLoading(true);
    let body = { phone: this.props.email, code: this.state.code, type: 'CLIENT', countryCode: this.props.countryCode };
    axios
      .put(`${API_ENDPOINT}/phoneConfirmationCode`, body)
      .then(response => {
        this.setState({ loading: false });
        this.props.onLoading(false);
        if (this.props.onDone) {
          this.props.onDone();
        }
      })
      .catch(error => {
        this.props.onLoading(false);
        this.setState({ loading: false });
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (error.response.status === 422) {
          showError(error.response.data.errors[0].msg);
        } else if (error.response.status === 400) {
          showError(error.response.data.errors);
        } else {
          showError(I18n.t('ui-error'));
        }
      });
  };

  reSendCode = () => {
    Keyboard.dismiss();
    this.setState({ loadingReSend: true });
    this.props.onLoading(true);
    let body = { phone: this.props.email, type: 'CLIENT', countryCode: '20' };
    axios
      .post(`${API_ENDPOINT}/phoneForgetPassword`, body)
      .then(response => {
        this.props.onLoading(false);
        this.setState({ loadingReSend: false, timer: '00: 40' });
        this.intervalCode();
      })
      .catch(error => {
        this.props.onLoading(false);
        this.setState({ loadingReSend: false });
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (error.response.status === 422) {
          showError(error.response.data.errors[0].msg);
        } else if (error.response.data.errors) {
          showError(error.response.data.errors);
        } else {
          showError(I18n.t('ui-error'));
        }
      });
  };
  _onFulfill(code) {
    // this.onSubmit(code);
  }

  render() {
    return (
      <View flex stretch>
        <View flex stretch centerX mb={5}>
          <Text
            center mb={10} size={7} bold>
            {I18n.t('codeMobile')}
          </Text>
          {/* {this.state.loadingReSend ? (
            <Indicator size={8} />
          ) : (
              <Text
                mh={15}
                style={{ textAlign: 'center', textDecorationLine: 'underline' }}
                color="secondary"
                onPress={
                  this.state.timer
                    ? null
                    : () => {
                      this.reSendCode();
                    }
                }>
                {this.state.timer ? this.state.timer : I18n.t('Send code')}
              </Text>
            )} */}
          <CodeInput
            keyboardType="decimal-pad"
            activeColor={colors.primaryText}
            inactiveColor={colors.primaryText}
            // eslint-disable-next-line react/no-string-refs
            ref="codeInputRef1"
            // secureTextEntry
            className={'border-box'}
            space={10}
            codeInputStyle={{
              backgroundColor: "transparent",
              borderWidth: 1,
              borderColor: '#DBDBDB',
              marginHorizontal: moderateScale(3),
              width: responsiveWidth(16),
              height: responsiveHeight(6)
            }}
            codeLength={4}
            // size={moderateScale(20)}
            inputPosition="left"
            onFulfill={code => {
              this.setState({ code });
            }}
            onCodeChange={code => {
              this.setState({ code });
            }}
          />
        </View>

        <Button
          mv={5}
          mh={4}
          mt={20}
          elevation={5}
          title={I18n.t('next one')}
          backgroundColor={colors.primary}
          stretch
          onPress={() => {
            this.onSubmit();
          }}
          processing={this.state.loading}
        />
      </View>
    );
  }
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
    lang: state.lang.lang,
  };
};

export default connect(mapStateToProps)(CodeSent);
