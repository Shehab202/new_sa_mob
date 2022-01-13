/* eslint-disable react-native/no-inline-styles */
import React, {Component} from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import {
  View,
  Text,
  Button,
  StarRating,
  Icon,
  showError,
  showSuccess,
  showInfo,
} from '../../ui';
import {connect} from 'react-redux';
import {API_ENDPOINT} from '../../configs';
import axios from 'axios';

class ModalRate extends Component {
  state = {rate: 0, loading: false};

  onSubmit = () => {
    let data = {rate: this.state.rate};
    this.setState({loading: true});
    axios
      .post(`${API_ENDPOINT}/product/${this.props.productId}/rate`, data)
      .then(res => {
        this.props.changeState(false);
        this.setState({loading: false});
        this.props.onDone({
          rate: res.data.rate,
          rateCount: res.data.rateCount,
          totalRate: res.data.totalRate,
        });
        showSuccess(I18n.t('Done rate product successfully'));
      })
      .catch(error => {
        this.setState({loading: false});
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
        onBackdropPress={() => {
          this.props.changeState(false);
        }}
        onBackButtonPress={() => {
          this.props.changeState(false);
        }}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View stretch backgroundColor="white"  p={10} center>
          <Icon
            type={'AntDesign'}
            name={'close'}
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
            }}
          />
          <Text>{I18n.t('Rate now')}</Text>
          <StarRating
            disabled={false}
            emptyStar={'md-star'}
            fullStar={'md-star'}
            halfStar={'ios-star-half'}
            iconSet={'Ionicons'}
            maxStars={5}
            mv={2}
            rate={this.state.rate}
            starPaddingHorizontal={2}
            size={17}
            selectedStar={rate => {
              this.setState({rate});
            }}
            fullStarColor={'primary'}
            emptyStarColor={'lightgray'}
            reversed={false}
          />
          <Button
            title={I18n.t('Send')}
            touchableOpacity
            backgroundColor="secondary"
            mt={10}
            onPress={
              this.state.loading
                ? null
                : () => {
                    if (this.state.rate === 0) {
                      showInfo(I18n.t('Should select rate'));
                    } else {
                      this.onSubmit();
                    }
                  }
            }
            width={70}
            paddingVertical={5}
            processing={this.state.loading}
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
)(ModalRate);
