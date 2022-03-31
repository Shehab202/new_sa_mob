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

  useEffect(() => {
    // console.log("DATA ADDRESS:: ", data);
   }, []);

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
        }
        else if (Array.isArray(error.response.data.errors)) {
          showError(error.response.data.errors[0].msg);
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  return (
    <View
      stretch
      backgroundColor="white"
      ph={5}
      pv={4}
      row
      spaceBetween
      mt={4}
      onPress={props.onClick ? () => props.onClick() : props.selectAddress ? () => props.selectAddress(data) : null}>
      <View flex stretch>
        <Text color="thirdly" bold size={7}>
          {data.address}
        </Text>
        <Text color="primaryText" size={7} bold>
          {data.street}
        </Text>
        <Text color="secondaryText" size={7} bold>
          {`${data.countryCode} ${data.phone}`}
        </Text>
      </View>
      <View ml={5}>
        <View
          backgroundColor="thirdly"
          p={2.5}
          onPress={() => {
            setVisibleModalDelete(true);
          }}>
          <Icon name="delete-outline" type="MaterialIcons" color="white" size={10} />
        </View>
        <View
          backgroundColor="primary"
          p={2.5}
          mt={4}
          onPress={() => {
            Navigation.push({
              name: 'AddAddress',
              passProps: {
                data: data,
                edit: true,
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
          <Icon name="edit" type="MaterialIcons" color="white" size={10} />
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
