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
  Image,
  showSuccess,
  Icon,
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { validationSchema } from './validation';
import { UserData } from '../../actions/authActions';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import Header from '../../components/Header';
import colors from '../../ui/defaults/colors';
import CountryPicker from 'react-native-country-picker-modal';

class EditProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      countryModalVisible: false,
      countryCode: this.props.user.countryCode ? this.props.user.countryCode : '966',
      countryKey: this.props.user.countryKey ? this.props.user.countryKey : 'SA'
    };
  }

  onSubmit = values => {
    let data = { name: values.name, phone: values.phone, countryCode: this.state.countryCode, countryKey: this.state.countryKey };
    if (values.email && values.email.toLowerCase() !== this.props.user.email.toLowerCase()) {
      data.email = values.email;
    }
    this.setState({ loading: true });
    axios
      .put(`${API_ENDPOINT}/user/updateInfo`, data)
      .then(res => {
        this.setState({ loading: false });
        this.props.UserData(res.data, false, true);
        showSuccess(I18n.t('Done edit profile successfully'));
        Navigation.pop();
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
    <View flex stretch mt={6} mh={4}>
      <Input
        {...injectFormProps('name')}
        label={I18n.t('fullName')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" requiredIcon
        rightItems={
          <Icon
            name="person-outline"
            type={'MaterialIcons'}
            size={10}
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
            size={10}
            pr={5}
            color={colors.secondaryText}
          />
        }
      />
      <Input
        {...injectFormProps('phone')}
        label={I18n.t('mobile')}
        height={7} borderRadius={0} size={6.5} requiredIcon
        borderWidth={0.5} bc="#D9D9D9" marginTop={6} marginVertical={0}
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

      <View stretch center>
        <Text color="secondaryText" size={5}>{I18n.t('phoneNoZero')}</Text>
      </View>

      {this.props.user.socialMediaType === 'NORMAL' ? (
        <View stretch row spaceBetween mt={3} mb={6}>
          <View
            backgroundColor={colors.primary}
            p={3}
            mr={4}
            elevation={4}
            equalSize={12}
            center
          >
            <Icon
              name={'lock-open-outline'}
              type={'MaterialCommunityIcons'}
              color="white"
              size={10}
            />
          </View>
          <View
            stretch
            flex
            ph={5}
            elevation={1}
            row
            spaceBetween
            backgroundColor="white"
            onPress={() => Navigation.push('ChangePassword')}>
            <Text size={6.5} color={colors.primaryText}>
              {I18n.t('Password modification')}
            </Text>
            <Icon
              name={this.props.rtl ? 'keyboard-arrow-left' : 'keyboard-arrow-right'}
              type={'MaterialIcons'}
              size={12}
              color="primaryText"
            />
          </View>
        </View>
      ) : null}

      <View flex stretch style={{ justifyContent: 'flex-end' }}>
        <Button
          backgroundColor={colors.primary}
          mt={5}
          title={I18n.t('Save')}
          ph={5}
          size={7}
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
    let { user } = this.props;
    return (
      <Wrapper loading={this.state.loading}>
        <View flex stretch backgroundColor="bg">
          <Header backgroundColor="white" title={I18n.t('Edit profile')} />
          <ScrollView flex stretch center flexGrow backgroundColor={'bg'} pb={5}>
            <Image
              source={require('../../assets/images/logo.png')}
              equalSize={30}
              resizeMode={'stretch'}
              mv={6}
            />
            <View btw={1} bc="#E2E2E2" pt={3} stretch mh={25} />
            <Form
              schema={{
                name: user.name ? user.name : '',
                email: user.email ? user.email : '',
                phone: user.phone ? user.phone + '' : '',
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
    user: state.auth.user,
  };
};

export default connect(
  mapStateToProps,
  { UserData },
)(EditProfile);
