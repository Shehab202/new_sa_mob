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

class EditProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
    };
  }

  onSubmit = values => {
    let data = { name: values.name, phone: values.phone };
    if (values.email.toLowerCase() !== this.props.user.email.toLowerCase()) {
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
    <View stretch ph={1} mt={10} mh={1}>
      <Input
        {...injectFormProps('name')}
        placeholder={I18n.t('fullName')}
        backgroundColor="white"
        // rightItems={
        //   <Icon
        //     name="person-outline"
        //     type={'MaterialIcons'}
        //     size={10}
        //     pr={5}
        //     color={colors.grey}
        //   />
        // }
      />
      <Input
        {...injectFormProps('email')}
        placeholder={I18n.t('email')}
        backgroundColor="white"
        email
        // rightItems={
        //   <Icon
        //     name="email-outline"
        //     type={'MaterialCommunityIcons'}
        //     size={10}
        //     pr={5}
        //     color={colors.grey}
        //   />
        // }
      />
      <Input
        {...injectFormProps('phone')}
        placeholder={I18n.t('mobile')}
        backgroundColor="white"
        phone
        // rightItems={
        //   <Icon
        //     name="mobile-alt"
        //     type={'FontAwesome5'}
        //     size={10}
        //     pr={5}
        //     color={colors.grey}
        //   />
        // }
      />
      {this.props.user.socialMediaType === 'NORMAL' ? (
        <View flex stretch row spaceBetween pv={2} mv={10}>
          <View
            backgroundColor={colors.secondary}
            p={5}
            mr={5}
            elevation={4}
            width={15}
            center
            >
            <Icon
              name={'lock-open-outline'}
              type={'MaterialCommunityIcons'}
              color="white"
              size={12}
            />
          </View>
          <View
            stretch
            flex
            ph={5}
            row
            spaceBetween
            backgroundColor="white"
            onPress={() => Navigation.push('ChangePassword')}>
            <Text size={8} bold color={colors.secondary}>
              {I18n.t('Password modification')}
            </Text>
            <Icon
              name={this.props.rtl ? 'keyboard-arrow-left' : 'keyboard-arrow-right'}
              type={'MaterialIcons'}
              size={12}
            />
          </View>
        </View>
      ) : null}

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
  );

  render() {
    let { user } = this.props;
    return (
      <Wrapper loading={this.state.loading}>
        <View flex stretch backgroundColor="bg">
          <Header backgroundColor="white" title={I18n.t('Edit profile')} />
          <ScrollView stretch center backgroundColor={'bg'} pb={5}>
            <Image
              source={require('../../assets/images/logo.png')}
              width={80}
              height={15}
              resizeMode={'contain'}
              mv={15}
            />
            <View btw={2} bc="#E2E2E2" p={2} stretch mh={20} />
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
