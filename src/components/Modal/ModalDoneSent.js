/* eslint-disable react-native/no-inline-styles */
import React, {Component} from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import {View, Text, Image, Icon} from '../../ui';
import {connect} from 'react-redux';
import { Platform } from 'react-native';

class ModalDoneSent extends Component {
  state = {image: '', loading: false};
  render() {
    return (
      <Modal
        isVisible={this.props.visible}
        transparent
        onRequestClose={() => {
          this.props.changeState(false);
          this.setState({image: ''});
        }}
        useNativeDriver
        onBackdropPress={() => {
          this.props.changeState(false);
          this.setState({image: ''});
        }}
        onBackButtonPress={() => {
          this.props.changeState(false);
          this.setState({image: ''});
        }}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View stretch backgroundColor="white" p={10} center>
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
              left: 0,
            }}
            onPress={() => {
              this.props.changeState(false);
              this.setState({image: ''});
            }}
          />
          <Image
            source={require('../../assets/images/doneOrder.png')}
            height={12}
            width={20}
            mv={10}
            resizeMode="stretch"
          />
          <Text color="secondary">
            {I18n.t('The order image was sent successfully')}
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
