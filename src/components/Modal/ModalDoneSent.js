/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Image, Icon, moderateScale } from '../../ui';
import { connect } from 'react-redux';
import { Platform } from 'react-native';

class ModalDoneSent extends Component {
  state = { image: '', loading: false };
  render() {
    return (
      <Modal
        isVisible={this.props.visible}
        transparent
        onRequestClose={() => {
          this.props.changeState(false);
        }}
        useNativeDriver
        onBackdropPress={() => {
          this.props.changeState(false);
        }}
        onBackButtonPress={() => {
          this.props.changeState(false);
        }}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          marginHorizontal: moderateScale(15)
        }}>
        <View stretch backgroundColor="white" ph={5} pt={10} pb={7} center>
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
            source={require('../../assets/images/doneOrder.png')}
            equalSize={20}
            resizeMode="contain"
          />
          <Text color="primaryText" size={7} mt={5} mb={2} bold>
            {I18n.t('formSentSuccessfully')}
          </Text>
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
)(ModalDoneSent);
