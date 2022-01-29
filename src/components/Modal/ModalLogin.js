import React, { Component } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Navigation, Image, Icon } from '../../ui';
import { connect } from 'react-redux';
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
          style={{ alignSelf: 'center' }}
          width={85}
          backgroundColor="transparent">
          <View
            stretch
            backgroundColor="white"
            center
            mt={2}
            width={85}>
            <Icon
              type={'MaterialCommunityIcons'}
              name={'close-thick'}
              size={6.5}
              circleRadius={6}
              color="secondaryText"
              pt={Platform.OS === 'ios' ? 3 : undefined}
              backgroundColor="rgba(114,124,142,0.2)"
              m={4}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
              }}
              onPress={() => {
                this.props.changeState(false);
              }}
            />
            <Image
              source={require('../../assets/images/warning.png')}
              equalSize={20}
              resizeMode={'contain'}
              mt={6}
            />
            <Text pt={4} pb={2} color="primaryText" bold size={7}>
              {I18n.t('loginFirst')}
            </Text>
            <Button
              title={I18n.t('Login')}
              stretch
              mh={5}
              height={7}
              touchableOpacity
              mb={6} mt={5}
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
