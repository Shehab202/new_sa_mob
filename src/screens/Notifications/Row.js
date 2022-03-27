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
import Axios from 'axios';

class Row extends Component {
  constructor(props) {
    super(props);

    this.state = {
      visibleModalDelete: false,
      loading: false,
    };
  }

  componentDidMount() {
    // console.log("NOTIF ROW:::: ", this.props.data);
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
                  <View backgroundColor="primary" pv={1.5} mt={4} mb={2} onPress={
                    data.subjectType === 'ORDER' ||
                      data.subjectType === 'CHANGE_ORDER_STATUS'
                      ? () => {
                        Navigation.push({
                          name: 'OrderDetails',
                          passProps: {
                            data: data.order,
                            id: data.order.id,
                            onCancel: data1 => { },
                          },
                        });
                      }
                      : null
                  }>
                    <Text color="white" size={6} mt={-2} ph={10}>{I18n.t('details')}</Text>
                  </View>
                </View> :
                <Text
                  stretch
                  size={6.5}
                  color="primary">
                  {data.description}
                </Text>}

              {data.subjectType === 'PROMOCODE' && (
                <Icon
                  name="copy"
                  type="Ionicons"
                  color={colors.grey}
                  size={12}
                  style={{
                    // transform: [{ rotateX: '135deg' }],
                    position: 'absolute', bottom: -10, left: this.props.rtl ? 0 : undefined, right: this.props.rtl ? undefined : 0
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
  {},
)(Row);
