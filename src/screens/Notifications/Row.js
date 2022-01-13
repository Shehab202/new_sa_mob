/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import { Text, View, Icon, showInfo, Navigation, showSuccess, showError } from '../../ui';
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

  onsubmit = (id) => {
    this.setState({ loading: true });
    Axios
      .delete(`${API_ENDPOINT}/notif/${id}`)
      .then(res => {
        this.setState({ loading: false });
        this.props.removeItemFromList(id);
        showSuccess(I18n.t('The notification has been successfully cleared'));
        this.setState({ visibleModalDelete: false })
      })
      .catch(error1 => {
        this.setState({ loading: false });
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else {
          showError(error1.response.data.errors);
        }
      });
  };

  render() {
    const { data, rtl } = this.props;
    return (
      <View stretch pv={2}>
        <Text
          size="6"
          color="#959595"
          style={{ alignSelf: rtl ? 'flex-start' : 'flex-end' }}>
          {moment(data.createdAt).format('DD/MM/YYYY')}
        </Text>
        <View stretch row spaceBetween pv={2}>
          <View
            stretch
            row
            flex
            // mh={5}
            // borderRadius={10}
            p={5}
            spaceBetween
            backgroundColor="white"
          >
            <Icon
              name="closecircle"
              type="AntDesign"
              color={colors.grey}
              size={9}
              // style={{
              //   position: 'absolute',
              //   bottom: 10,
              //   right: props.rtl ? undefined : 20,
              //   left: props.rtl ? 20 : undefined,
              //   zIndex: 201,
              // }}
              style={{
                position: 'absolute', top: 5,
                right: 5,
                // left: rtl ? 5 : undefined
              }}
              onPress={() => {
                this.setState({ visibleModalDelete: true })
              }}
            />
            <Icon
              name="notifications-none"
              type="MaterialIcons"
              color={"thirdly"}
              size={13}
            />
            <View stretch flex mr={5}
              onPress={
                data.subjectType === 'ORDER' ||
                  data.subjectType === 'CHANGE_ORDER_STATUS'
                  ? () => {
                    Navigation.push({
                      name: 'OrderDetails',
                      passProps: {
                        data: data.order,
                        onCancel: data1 => { },
                      },
                    });
                  }
                  : null
              }>
              <Text
                marginLeft={5}
                marginRight={15}
                stretch
                size={8}
                color="secondary">
                {data.description}
              </Text>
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
            </View>
          </View>
        </View>
        <ModalDelete
          visible={this.state.visibleModalDelete}
          changeState={() => {
            this.setState({ visibleModalDelete: false })
          }}
          title={I18n.t('deleteNoti')}
          onDone={() => {
            this.onsubmit(data.id);
          }}
          loading={this.state.loading}
        />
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
