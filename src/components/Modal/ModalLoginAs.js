import React, { Component } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Navigation, Image, Icon, showError } from '../../ui';
import { connect } from 'react-redux';
import colors from '../../ui/defaults/colors';
import { getToken, UserData, VisitorData } from '../../actions/authActions';
import Axios from 'axios';
import { API_ENDPOINT } from '../../configs';
import { Platform } from 'react-native';

class ModalLoginAs extends Component {
  state = {
    loading: false
  };

  onSubmit = async () => {
    const data = await getToken();
    this.setState({ loading: true });
    Axios
      .post(`${API_ENDPOINT}/visitor/signup`, data, {
        headers: {
          'Content-Type': 'application/json',
        },
      })
      .then(res => {
        this.props.VisitorData(res.data);
        this.props.onSelectVisitor();
        // this.props.changeState(false);
        // showSuccess(I18n.t('Done send request'));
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

  render() {
    return (
      <Modal
        isVisible={this.props.visible}
        transparent
        onRequestClose={() => {
          this.props.changeState(false);
        }}
        useNativeDriver
        onBackdropPress={() => this.props.changeState(false)}
        onBackButtonPress={() => this.props.changeState(false)}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View
          stretch
          center
          style={{ alignSelf: 'center' }}
          width={90}
          backgroundColor="transparent">
          <View
            stretch
            backgroundColor="white"
            center
            mt={2} p={10}
            width={90}>
            <Icon
              type={'AntDesign'}
              name={'close'}
              pt={Platform.OS === 'ios' ? 3 : undefined}
              size={7}
              circleRadius={8}
              backgroundColor="#DCDCDC"
              m={7}
              style={{
                position: 'absolute',
                top: 0,
                left: this.props.rtl ? 0 : undefined,
                right: !this.props.rtl ? 0 : undefined,
              }}
              onPress={() => {
                this.props.changeState(false);
              }}
            />
            <Text bold >{I18n.t('Continuing as')}</Text>
            <View stretch row spaceBetweeen mt={10}>
              <View stretch width={35} center backgroundColor={colors.grayC} pv={10} mr={10}
                onPress={() => {
                  this.props.changeState(false);
                  Navigation.push("Login")
                }} touchableOpacity
              >
                <Icon
                  name='user'
                  type='FontAwesome'
                  size={18}
                // color={colors.primary}
                />
                <Text >{I18n.t('User')}</Text>
              </View>
              <View width={35} stretch center backgroundColor={colors.grayC} pv={10}
                processing={this.state.loading}
                onPress={() => {
                  this.onSubmit();
                  this.props.changeState(false);
                }} touchableOpacity>
                <Image
                  source={require('../../assets/images/visitor.png')}
                  width={10}
                  height={7}
                  resizeMode={'contain'}
                />
                <Text >{I18n.t('visitor')}</Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>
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
  { UserData, VisitorData },
)(ModalLoginAs);
