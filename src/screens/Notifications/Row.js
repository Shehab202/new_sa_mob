/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import { Text, View, Icon, showInfo, Navigation, showSuccess, showError, Image } from '../../ui';
import { connect } from 'react-redux';
import moment from 'moment';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { Clipboard } from 'react-native';
import { TextInput } from 'react-native';
import ModalDelete from '../../components/Modal/ModalDelete';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import { refreshList } from '../../actions/list';

class Row extends Component {
  constructor(props) {
    super(props);

    this.state = {
      visibleModalDelete: false,
      loading: false,
      deliveryType: props.data.order ? props.data.order.deliveryType : '',
    };
  }

  componentDidMount() {
    // console.log("NOTIF ROW:::: ", this.props.data);
  }

  setDeliveryType(address = null) {
    if (!this.state.deliveryType) {
      showInfo(I18n.t('deliveryTypeMustBeSet'));
      return;
    }
    let _data = {
      deliveryType: this.state.deliveryType,
    }
    if (this.state.deliveryType === 'TO_HOME') {
      if (!this.props.data.order.address && !address) {
        showInfo(I18n.t('Should select address'));
        Navigation.push({
          name: 'AddressesList',
          passProps: {
            payment: true,
            selectAddress: data => {
              this.setDeliveryType(data);
            },
          },
        });
        return;
      }
      else {
        _data.address = address ? address.id : Object.keys(this.props.data.order.address).length > 0 ? this.props.data.order.address.id : this.props.data.order.address;
      }
    }
    this.setState({ loading: true });
    axios.post(`${API_ENDPOINT}/order/${this.props.data.order.id}/deliveryType`, _data).then(res => {
      console.log("RES:::: ", res);
      this.setState({ loading: false });
      this.props.refreshList(['orders', 'notificationList']);
      showSuccess(I18n.t('deliveryTypeSetSuccess'));
    }).catch(error => {
      console.log("error ", error)
      console.log("error ", error.response)
      this.setState({ loading: false });
      if (!error.response) {
        showError(I18n.t('ui-networkConnectionError'));
        return;
      } else if (error.response.status === 422) {
        showError(error.response.data.errors[0].msg);
      } else {
        showError(error.response.data.errors);
      }
    })
  }

  render() {
    const { data, rtl } = this.props;
    return (
      <View stretch pv={2} mh={4}>
        <Text
          size={5.5}
          color="#959595"
          style={{ alignSelf: rtl ? 'flex-start' : 'flex-end' }}>
          {moment(data.createdAt).format('DD/MM/YYYY - hh:mm A')}
        </Text>
        <View stretch row spaceBetween pv={2}>
          <View
            stretch
            row
            flex
            // mh={5}
            borderRadius={2}
            pv={2}
            ph={4}
            spaceBetween
            backgroundColor="white"
          >
            <View stretch flex>
              {data.subjectType === 'ORDER' ||
                data.subjectType === 'CHANGE_ORDER_STATUS'
                ? <View stretch>
                  <Text size={6}>{`${I18n.t('orderNum')}: ${data.order.orderNumber}`}</Text>
                  <Text size={6} color="secondaryText" mt={-2}>{`${I18n.t(`${data.order.type}`)}`}</Text>
                  <Text
                    stretch mt={-2}
                    size={6} bold
                    color="thirdly">
                    {data.description}
                  </Text>
                  {!data.order.deliveryType && data.showPaymentMethod && data.order.status === 'READY_TO_DELIVER' ?
                    <View stretch mt={4}>
                      <View stretch row onPress={data.order.deliveryType ? undefined : () => {
                        this.setState({ deliveryType: 'FROM_STORE' });
                      }}>
                        <View center bw={this.state.deliveryType === 'FROM_STORE' ? 2 : 2} borderRadius={2} equalSize={5} bc={this.state.deliveryType === 'FROM_STORE' ? 'primary' : '#959595'}>
                          {this.state.deliveryType === 'FROM_STORE' ? <Icon name="check" type="FontAwesome5" color="primary" size={5.5} /> : null}
                        </View>
                        <Text ph={4} mt={-2} size={6.5} color={this.state.deliveryType === 'FROM_STORE' ? 'primary' : '#959595'}>{I18n.t('recieveFromShowRoom')}</Text>
                      </View>

                      <View stretch row mt={3} onPress={data.order.deliveryType ? undefined : () => {
                        this.setState({ deliveryType: 'TO_HOME' });
                      }}>
                        <View center bw={this.state.deliveryType === 'TO_HOME' ? 2 : 2} borderRadius={2} equalSize={5} bc={this.state.deliveryType === 'TO_HOME' ? 'primary' : '#959595'}>
                          {this.state.deliveryType === 'TO_HOME' ? <Icon name="check" type="FontAwesome5" color="primary" size={5.5} /> : null}
                        </View>
                        <Text ph={4} mt={-2} size={6.5} color={this.state.deliveryType === 'TO_HOME' ? 'primary' : '#959595'}>{I18n.t('deliverToHome')}</Text>
                      </View>
                    </View> : null}
                  <View backgroundColor="primary" pv={1.5} mt={4} mb={2} onPress={
                    data.subjectType === 'ORDER' ||
                      data.subjectType === 'CHANGE_ORDER_STATUS'
                      ? () => {
                        if (!data.order.deliveryType && data.showPaymentMethod && data.order.status === 'READY_TO_DELIVER') {
                          this.setDeliveryType();
                        }
                        else {
                          if (data.subjectType === 'ALERT_PRODUCT') {
                            Navigation.push({
                              name: 'ProductDetails',
                              passProps: {
                                id: data.subject,
                              },
                            });
                          }
                          else {
                            Navigation.push({
                              name: 'OrderDetails',
                              passProps: {
                                data: data.order,
                                id: data.order.id,
                                onCancel: data1 => { },
                              },
                            });
                          }
                        }
                      }
                      : null
                  }>
                    <Text color="white" size={6} mt={-2} ph={10}>{!data.order.deliveryType && data.showPaymentMethod && data.order.status === 'READY_TO_DELIVER' ? I18n.t('Confirm') : I18n.t('details')}</Text>
                  </View>
                </View> :
                <Text
                  stretch
                  mr={10}
                  size={6.5}
                  color="primary">
                  {data.description}
                </Text>}

              {data.subjectType === 'PROMOCODE' && (
                <Icon
                  name="copy"
                  type="Ionicons"
                  color={colors.primary}
                  size={10}
                  style={{
                    // transform: [{ rotateX: '135deg' }],
                    position: 'absolute', bottom: 0, left: this.props.rtl ? 0 : undefined, right: this.props.rtl ? undefined : 0
                  }}
                  onPress={() => {
                    Clipboard.setString(data.promoCode.code + '');
                    showInfo(I18n.t('doneCopy'));
                  }}
                />
              )}
              {data.image ? <Image source={{ uri: `${API_ENDPOINT}${data.image}` }} flex stretch height={20} resizeMode="contain" /> : null}
            </View>
          </View>
        </View>
        {/* <ModalDelete
          visible={this.state.visibleModalDelete}
          changeState={() => {
            this.setState({ visibleModalDelete: false })
          }}
          title={I18n.t('deleteNoti')}
          onDone={() => {
            this.onsubmit(data.id);
          }}
          loading={this.state.loading}
        /> */}
      </View>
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
  { refreshList },
)(Row);
