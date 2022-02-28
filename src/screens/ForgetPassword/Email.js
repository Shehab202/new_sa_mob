import React, { Component } from 'react';
import { Keyboard } from 'react-native';
import { Form, Input, Button, View, Icon, showError, Text } from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import { validationSchema } from './validationEmail';
import colors from '../../ui/defaults/colors';
import CountryPicker from 'react-native-country-picker-modal';

class Email extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      countryCode: '966',
      countryKey: 'SA',
      countryModalVisible: false
    };
  }

  onSubmit = values => {
    Keyboard.dismiss();
    this.setState({ loading: true });
    values.countryCode = this.state.countryCode;
    // this.props.onLoading(true);
    axios
      .post(`${API_ENDPOINT}/phoneForgetPassword`, values)
      .then(response => {
        this.setState({ loading: false });
        if (this.props.onDone) {
          this.props.onLoading(false);
          this.props.onDone(values.phone, this.state.countryCode, this.state.countryKey);
        }
      })
      .catch(error => {
        this.props.onLoading(false);
        this.setState({ loading: false });
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (error.response.status === 403) {
          showError(error.response.data.errors);
        } else {
          showError(I18n.t('ui-error'));
        }
      });
  };

  renderForm = ({ injectFormProps, handleSubmit }) => (
    <View stretch flex ph={4} centerX>
      <Input
        {...injectFormProps('phone')}
        label={I18n.t('mobile')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9"
        phone
        rightItems={
          // <Icon
          //   name="mobile-alt"
          //   type={'FontAwesome5'}
          //   size={8}
          //   pr={5}
          //   color={colors.secondaryText}
          // />
          <View row mh={3} onPress={() => {
            this.setState({ countryModalVisible: true });
          }}>
            <Icon name="keyboard-arrow-down" type="MaterialIcons" color="thirdly" size={10} pt={1} />
            <View mh={0.5} />
            <Text color="thirdly" size={6}>{this.state.countryCode}</Text>
          </View>
        }
      />
      <View flex stretch style={{ justifyContent: 'flex-end' }}>
        <Button
          elevation={5}
          mv={5}
          mt={20}
          title={I18n.t('sendCode')}
          backgroundColor={colors.primary}
          stretch
          onPress={this.state.loading ? null : handleSubmit}
          processing={this.state.loading}
        />
      </View>
    </View>
  );

  render() {
    return (
      <View flex stretch center>
        <Text center mb={10} size={7} bold>
          {I18n.t('sendCodeTo')}
        </Text>

        <Form
          schema={{
            phone: '',
            type: 'CLIENT',
          }}
          onSubmit={this.onSubmit}
          render={this.renderForm}
          validationSchema={validationSchema}
        />
        {this.state.countryModalVisible && (
          <CountryPicker
            visible={this.state.countryModalVisible}
            withFilter
            withCallingCode
            excludeCountries={['IL']}
            preferredCountries={['SA', 'EG']}
            onSelect={country => {
              this.setState({ countryCode: `${country.callingCode}`, countryKey: `${country.cca2}` });
            }}
            onClose={() => {
              this.setState({ countryModalVisible: false });
            }}
          />
        )}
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

export default connect(mapStateToProps)(Email);
