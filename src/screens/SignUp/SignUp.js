/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import {
  Form,
  Text,
  Input,
  Button,
  Navigation,
  View,
  ScrollView,
  showError,
  Wrapper,
  Icon,
  responsiveHeight,
  Image,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { validationSchema } from './validation';
import { UserData } from '../../actions/authActions';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import Header from '../../components/Header';
import { SetCountry } from '../../actions/authActions';
import colors from '../../ui/defaults/colors';

class SignUp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
    };
  }

  onSubmit = values => {
    this.setState({ loading: true });
    axios
      .post(`${API_ENDPOINT}/signup`, values)
      .then(res => {
        this.props.UserData(res.data, true);
        this.setState({ loading: false });
        Navigation.pop();
        
        setTimeout(() => {
          if(this.props.onDone){
            this.props.onDone();
          }else{
          Navigation.pop();}
        }, 500);
      })
      .catch(error => {
        this.setState({ loading: false });
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (error.response.status === 422) {
          showError(error.response.data.errors[0].msg);
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  renderForm = ({ injectFormProps, handleSubmit, errors, setFieldValue }) => (
    <View stretch ph={1} mh={1}>
      <Input
        {...injectFormProps('name')}
        placeholder={I18n.t('fullName')}
        backgroundColor="white"
        rightItems={
          <Icon
            name="person-outline"
            type={'MaterialIcons'}
            size={10}
            pr={5}
            color={colors.grey}
          />
        }
      />
      <Input
        {...injectFormProps('email')}
        placeholder={I18n.t('email')}
        backgroundColor="white"
        email
        rightItems={
          <Icon
            name="email-outline"
            type={'MaterialCommunityIcons'}
            size={10}
            pr={5}
            color={colors.grey}
          />
        }
      />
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
        backgroundColor={colors.secondary}
        mt={5}
        title={I18n.t('registration')}
        ph={5}
        size={8}
        elevation={5}
        stretch
        onPress={this.state.loading ? null : handleSubmit}
        processing={this.state.loading}
        center
      />
    </View>
  );

  render() {
    return (
      <Wrapper loading={this.state.loading}>
        <View flex stretch backgroundColor="bg">
          <Header backgroundColor="white" />
          <ScrollView stretch center backgroundColor={'bg'} pb={5}>
            <View stretch center backgroundColor={"white"} pb={10}>
              <Image
                source={require('../../assets/images/logo.png')}
                stretch
                height={10}
                resizeMode={'contain'}
                mv={5} mh={10} 
              />
            </View>
            <Text size={10}bold color="secondary" mv={5}>
              {I18n.t('new registration')}
            </Text>
            <Form
              schema={{
                name: '',
                phone: '',
                email: '',
                password: '',
                r_password: '',
                countryKey: 'EG',
                countryCode: '20',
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
    country: state.auth.country,
  };
};

export default connect(
  mapStateToProps,
  { UserData, SetCountry },
)(SignUp);
