import React, { useEffect, useState } from 'react';
import { Text, View, Navigation, Icon, showSuccess, showError } from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import ModalDelete from '../../components/Modal/ModalDelete';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';

function Row(props) {
  const { data } = props;
  const [visibleModalDelete, setVisibleModalDelete] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => { }, []);

  let onSubmit = () => {
    axios
      .delete(`${API_ENDPOINT}/address/${data.id}`)
      .then(res => {
        setLoading(false);
        if (props.payment) {
          props.onDelete();
        }
        props.removeItemFromList(data.id);
        setVisibleModalDelete(false);
        showSuccess(I18n.t('Done add address successfully'));
      })
      .catch(error => {
        setLoading(false);
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  return (
    <View
      stretch
      backgroundColor="white"
      p={5}
      mh={1}
      row
      spaceBetween
      elevation={5}
      mv={5}
      onPress={props.selectAddress ? () => props.selectAddress(data) : null}>
      <View flex>
        <Text color="secondary" bold>
          {`${data.addressLine_1} ${data.city} ${data.country.name}`}
        </Text>
      </View>
      <View ml={5}>
        <View
          backgroundColor="thirdly"
          p={3}
          onPress={() => {
            setVisibleModalDelete(true);
          }}>
          <Icon name="delete" type="AntDesign" color="white" />
        </View>
        {data.lat ? (
          <View
            backgroundColor="secondary"
            p={3}
            mv={5}
            onPress={() => {
              Navigation.push({
                name: 'MapLocation',
                passProps: {
                  point: { lat: data.lat, long: data.long },
                  dataView: true,
                },
              });
            }}>
            <Icon name="location-pin" type="Entypo" color="white" />
          </View>
        ) : null}
        <View
          backgroundColor="#6ED27C"
          p={3}
          mt={data.lat ? 0 : 5}
          onPress={() => {
            Navigation.push({
              name: 'EditAddress',
              passProps: {
                data: data,
                onDone: data1 => {
                  if (props.payment) {
                    props.onUpdate(data1);
                  } else {
                    props.updateItemInList(data.id, data1);
                  }
                },
              },
            });
          }}>
          <Icon name="edit" type="Entypo" color="white" />
        </View>
        <ModalDelete
          visible={visibleModalDelete}
          changeState={() => {
            setVisibleModalDelete(false);
          }}
          title={I18n.t('Are you want to remove this address')}
          onDone={() => {
            setLoading(true);
            onSubmit();
          }}
          loading={loading}
        />
      </View>
    </View>
  );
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
