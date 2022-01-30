import React, { Component } from 'react';
import { Keyboard } from 'react-native';
import { Form, Text, Input, Button, View, showError, Navigation } from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import { validationSchema } from './validationPassword';
import colors from '../../ui/defaults/colors';

class NewPassword extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      remember: false,
    };
  }

  onSubmit = values => {
    Keyboard.dismiss();
    this.setState({ loading: true });
    // this.props.onLoading(true);
    axios
      .put(`${API_ENDPOINT}/phonePasswordChange`, values)
      .then(response => {
        this.setState({ loading: false });
        this.props.onLoading(false);
        if (this.props.onDone) {
          this.props.onDone(response.data);
        }
        Navigation.pop();
        setTimeout(() => {
          Navigation.pop();
        }, 500);
      })
      .catch(error => {
        this.props.onLoading(false);
        this.setState({ loading: false });
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (error.response.status === 404) {
          showError(error.response.data);
        } else {
          showError(I18n.t('ui-error'));
        }
      });
  };

  renderForm = ({ injectFormProps, handleSubmit }) => (
    <View stretch centerX flex mh={4}>
      <Input
        {...injectFormProps('password')}
        label={I18n.t('password')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9"
        secure
        showSecureEye
      />

      <Input
        {...injectFormProps('r_password')}
        label={I18n.t('confirmPassword')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" marginTop={6}
        secure
        showSecureEye
      />

      <View flex stretch style={{ justifyContent: 'flex-end' }}>
        <Button
          mv={5}
          mt={15}
          elevation={5}
          title={I18n.t('Save')}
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
          {I18n.t('Enter the new password')}
        </Text>
        <Form
          schema={{
            password: '',
            r_password: '',
            phone: this.props.email,
            type: 'CLIENT',
          }}
          onSubmit={this.onSubmit}
          render={this.renderForm}
          validationSchema={validationSchema}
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

export default connect(mapStateToProps)(NewPassword);
