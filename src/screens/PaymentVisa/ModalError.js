/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button } from '../../ui';
import { connect } from 'react-redux';

class ModalError extends Component {
  state = {};

  render() {
    return (
      <Modal
        isVisible={this.props.visible}
        transparent
        // onRequestClose={() => {
        //   this.props.changeState(false);
        // }}
        useNativeDriver
        // onBackdropPress={() => this.props.changeState(false)}
        // onBackButtonPress={() => this.props.changeState(false)}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View stretch backgroundColor="white" borderRadius={5} p={10} center>
          <Text mb={10} stretch center size={7} style={{ textAlign: 'center' }}>
            {this.props.rtl
              ? this.props.isMada ? 'عذرا يرجى اختيار خيار الدفع "مدى" لإتمام عملية الشراء بنجاح' : 'حدثت مشكله ما خلال الدفع'
              : this.props.isMada ? 'Sorry! please select "mada" payment option in order to be able to complete your purhcase successfully' : 'A problem occurred during payment'}
          </Text>

          <Button
            title={I18n.t('Cancel')}
            touchableOpacity
            backgroundColor="primary"
            onPress={() => {
              this.props.changeState(false);
            }}
            width={80}
            paddingVertical={3}
            borderRadius={3}
          />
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
)(ModalError);
