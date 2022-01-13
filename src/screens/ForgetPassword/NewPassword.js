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
    <View stretch centerX flex >
      <Input
        {...injectFormProps('password')}
        placeholder={I18n.t('password')}
        backgroundColor="white"
        secure
        showSecureEye
      />

      <Input
        {...injectFormProps('r_password')}
        placeholder={I18n.t('confirmPassword')}
        backgroundColor="white"
        secure
        showSecureEye
      />

      <Button
        mv={5}
        mt={15}
        elevation={5}
        title={I18n.t('Save')}
        backgroundColor={colors.secondary}
        stretch
        onPress={this.state.loading ? null : handleSubmit}
        processing={this.state.loading}
      />
    </View>
  );

  render() {
    return (
      <View flex stretch>
        <Text stretch center size={8} pv={5} mb={10} bold color="secondary">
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
