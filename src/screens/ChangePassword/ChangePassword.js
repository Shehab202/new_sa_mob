import React, { Component } from 'react';
import {
  Form,
  Input,
  Button,
  Navigation,
  View,
  ScrollView,
  showError,
  showSuccess,
  Wrapper,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { validationSchema } from './validation';
import { UserData } from '../../actions/authActions';
import Header from '../../components/Header';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import colors from '../../ui/defaults/colors';

class ChangePassword extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      remember: false,
    };
    this.phoneRef = React.createRef();
    this.passRef = React.createRef();
  }

  onSubmit = values => {
    this.setState({ loading: true });
    try {
      axios
        .put(`${API_ENDPOINT}/user/changepassword`, values)
        .then(async response => {
          this.setState({ loading: false });
          Navigation.pop();
          showSuccess(I18n.t('Done change password Successfully'));
        })
        .catch(error => {
          this.setState({ loading: false });
          if (!error.response) {
            showError(I18n.t('network_error'));
            return;
          } else {
            showError(error.response.data.errors);
            return;
          }
        });
    } catch (error) {
      this.setState({ loading: false });
      showError(I18n.t('error'));
    }
  };

  renderForm = ({ injectFormProps, handleSubmit }) => (
    <View flex stretch center ph={1} mt={5} mh={1}>
      <Input
        {...injectFormProps('currentPassword')}
        placeholder={I18n.t('Current password')}
        backgroundColor="white"
        secure
        // bold
        showSecureEye
      />
      <Input
        {...injectFormProps('newPassword')}
        placeholder={I18n.t('newPassword')}
        backgroundColor="white"
        secure
        showSecureEye
      />
      <Input
        {...injectFormProps('confirmedNewPassword')}
        placeholder={I18n.t('confirmPassword')}
        backgroundColor="white"
        secure
        showSecureEye
      />

      <View flex stretch center style={{ justifyContent: 'flex-end' }}>
        <Button
          backgroundColor={colors.secondary}
          mt={5}
          title={I18n.t('Save')}
          ph={5}
          size={8}
          elevation={5}
          stretch
          onPress={this.state.loading ? null : handleSubmit}
          processing={this.state.loading}
          center
        />
      </View>
    </View>
  );

  render() {
    return (
      <Wrapper loading={this.state.loading}>
        <View flex stretch backgroundColor="bg">
          <Header backgroundColor="white" title={I18n.t('Password modification')} />
          <ScrollView
            stretch
            flexGrow
            backgroundColor={'bg'}
            pb={5}>
            <Form
              schema={{
                currentPassword: '',
                newPassword: '',
                confirmedNewPassword: '',
              }}
              onSubmit={this.onSubmit}
              render={this.renderForm}
              validationSchema={validationSchema}
            />
          </ScrollView>
        </View>
      </Wrapper>
    );
  }
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
  };
};

export default connect(
  mapStateToProps,
  { UserData },
)(ChangePassword);
