import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Navigation,
  Icon,
  Image,
  showInfo,
  SoundEffect,
  responsiveWidth,
  showError,
  showSuccess,
} from '../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { API_ENDPOINT } from '../configs';
import { refreshList } from '../actions/list';
import colors from '../ui/defaults/colors';
import Indicator from '../ui/Indicator';

const LoadMoreComp = (props) => {

    return (
        <View stretch center pt={3} pb={12} style={props.grid && props.rtl ? { transform: [{ scaleX: -1 }] } : null}>
            <View ph={6} center backgroundColor='secondary' pv={1} borderRadius={10} onPress={props.onPress ? () => { props.onPress() } : undefined}>
                <Text color="white" size={6}>{I18n.t('moreOffers')}</Text>
            </View>
        </View>
    );

}

const mapStateToProps = state => {
    return {
      user: state.auth.user,
      token: state.auth.token,
      rtl: state.lang.rtl,
    };
  };

export default connect(mapStateToProps)(LoadMoreComp);
