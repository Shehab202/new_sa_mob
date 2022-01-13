import React, {Component} from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import {View, Text, Button, Navigation, Image, Icon} from '../../ui';
import {connect} from 'react-redux';
import { Platform } from 'react-native';

class ModalLogin extends Component {
  state = {
    processing: false,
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
          style={{alignSelf: 'center'}}
          width={90}
          backgroundColor="transparent">
          <View
            stretch
            backgroundColor="white"
            center
            mt={2}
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
            <Image
              source={require('../../assets/images/should.png')}
              width={14}
              height={7}
              resizeMode={'contain'}
              mv={5}
              mt={10}
            />
            <Text pt={5} color="#2D2D2D" bold stretch center>
              {I18n.t('loginFirst')}
            </Text>
            <Button
              title={I18n.t('Login')}
              backgroundColor="secondary"
              width={75}
              height={7}
              touchableOpacity
              mv={5}
              bw={0}
              onPress={() => {
                Navigation.push('Login');
                this.props.changeState(false);
              }}
            />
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
  {},
)(ModalLogin);
