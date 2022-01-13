import React, {Component} from 'react';
import {Keyboard} from 'react-native';
import {Form, Input, Button, View, Icon, showError, Text} from '../../ui';
import {connect} from 'react-redux';
import I18n from 'react-native-i18n';
import {API_ENDPOINT} from '../../configs';
import axios from 'axios';
import {validationSchema} from './validationEmail';
import colors from '../../ui/defaults/colors';

class Email extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
    };
  }

  onSubmit = values => {
    Keyboard.dismiss();
    this.setState({loading: true});
    // this.props.onLoading(true);
    axios
      .post(`${API_ENDPOINT}/phoneForgetPassword`, values)
      .then(response => {
        this.setState({loading: false});
        if (this.props.onDone) {
          this.props.onLoading(false);
          this.props.onDone(values.phone);
        }
      })
      .catch(error => {
        this.props.onLoading(false);
        this.setState({loading: false});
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

  renderForm = ({injectFormProps, handleSubmit}) => (
    <View stretch flex ph={5} centerX>
      <Input
        {...injectFormProps('phone')}
        placeholder={I18n.t('mobile')}
        backgroundColor="white"
        phone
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
      <Button
        elevation={5}
        mv={5}
        mt={20}
        title={I18n.t('sendCode')}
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
        <Text stretch center mv={10} size={8} bold color="secondary">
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
