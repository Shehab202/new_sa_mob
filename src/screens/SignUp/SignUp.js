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
import CountryPicker from 'react-native-country-picker-modal';
import Checkbox from '../../components/Checkbox';

class SignUp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      countryModalVisible: false,
      countryCode: '966',
      countryKey: 'SA',
      agree: false,
    };
  }

  onSubmit = values => {
    this.setState({ loading: true });
    let data = { ...values };
    data.countryCode = this.state.countryCode;
    data.countryKey = this.state.countryKey;
    if (!data.email) {
      delete data.email;
    }
    // console.log("DATA SEND::: ", data);
    axios
      .post(`${API_ENDPOINT}/signup`, data)
      .then(res => {
        this.props.UserData(res.data, true);
        this.setState({ loading: false });
        Navigation.pop();

        setTimeout(() => {
          if (this.props.onDone) {
            this.props.onDone();
          } else {
            Navigation.pop();
          }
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
    <View stretch ph={4} mh={1}>
      <Input
        {...injectFormProps('name')}
        label={I18n.t('name')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" requiredIcon
        rightItems={
          <Icon
            name="person-outline"
            type={'MaterialIcons'}
            size={9}
            pr={5}
            color={colors.secondaryText}
          />
        }
      />
      <Input
        {...injectFormProps('email')}
        label={I18n.t('email')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" marginTop={6}
        email
        rightItems={
          <Icon
            name="email-outline"
            type={'MaterialCommunityIcons'}
            size={9}
            pr={5}
            color={colors.secondaryText}
          />
        }
      />
      <Input
        {...injectFormProps('phone')}
        label={I18n.t('mobile')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" marginTop={6} marginVertical={0}
        phone requiredIcon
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
      <View stretch center>
        <Text color="secondaryText" size={5}>{I18n.t('phoneNoZero')}</Text>
      </View>
      <Input
        {...injectFormProps('password')}
        label={I18n.t('password')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" marginTop={6}
        secure requiredIcon
        showSecureEye
      />
      <Input
        {...injectFormProps('r_password')}
        label={I18n.t('confirmPassword')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" marginTop={6}
        secure requiredIcon
        showSecureEye
      />
      <View stretch row centerX mv={2}>
        <Checkbox
          status={this.state.agree ? true : false}
          color={'primaryText'}
          onPress={() => {
            this.setState({ agree: !this.state.agree });
          }}
        />
        <View stretch row mt={-2}>
          <Text size={6.5}>{I18n.t('accept')}</Text>
          <Text size={6.5} color="thirdly" line mh={2} onPress={() => {
            Navigation.push('TermsAndConditions');
          }}>{I18n.t('terms and conditions1')}</Text>
        </View>
      </View>

      <Button
        disabled={!this.state.agree}
        backgroundColor={colors.primary}
        mt={5}
        title={I18n.t('registration')}
        ph={5}
        size={7}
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
          <Header backgroundColor="white" small />
          <ScrollView stretch center backgroundColor={'bg'} pb={5}>
            <View stretch center backgroundColor={"white"} pb={10}>
              <Image
                source={require('../../assets/images/logo.png')}
                equalSize={30}
                resizeMode={'stretch'}
                mv={5} mh={10}
              />
            </View>
            <Text size={7.5} bold mt={5} mb={8} color="thirdly">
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
