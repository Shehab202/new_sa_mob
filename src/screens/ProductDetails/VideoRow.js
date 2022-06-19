/* eslint-disable react-native/no-inline-styles */
import React, {Component, useRef, useState} from 'react';
import {
  Icon,
  List,
  responsiveHeight,
  responsiveWidth,
  Text,
  View,
} from '../../ui';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import Video from 'react-native-video';
import Indicator from '../../ui/Indicator';
import {API_ENDPOINT} from '../../configs';
import {useSelector} from 'react-redux';
import {Platform} from 'react-native';

const Row = props => {
  const rtl = useSelector(state => state.lang.rtl);
  const vidRef = useRef(null);
  const [paused, setPaused] = useState(true);
  const [loading, setLoading] = useState(Platform.OS === 'android');
  const [ready, setReady] = useState(false);

  return (
    <View stretch ml={4} center mr={2}>
      <View borderRadius={10} height={25} width={65} center>
        {paused ? (
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,
              zIndex: 500,
            }}
            backgroundColor="rgba(0,0,0,0.2)"
          />
        ) : null}
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            zIndex: 600,
          }}
          center>
          {loading ? (
            <Indicator color="white" />
          ) : paused ? (
            <Icon
              name="play"
              type="FontAwesome5"
              color="white"
              size={14}
              flip
              onPress={() => {
                setPaused(false);
              }}
            />
          ) : null}
        </View>
        <Video
          source={{
            uri: props.data.includes('http')
              ? props.data
              : `${API_ENDPOINT}${props.data}`,
          }}
          ref={vidRef}
          style={{
            position: 'absolute',
            backgroundColor: colors.primary,
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            transform: [{scaleX: rtl ? -1 : 1}],
          }}
          playInBackground={false}
          paused={paused}
          resizeMode="contain"
          repeat={false}
          onLoad={() => {
            setLoading(false);
            setPaused(true);
            setReady(true);
          }}
          onBuffer={() => {
            setLoading(Platform.OS === 'android');
          }}
          onEnd={() => {
            setPaused(true);
            if (vidRef.current) {
              vidRef.current.seek(0);
            }
          }}
        />
        {!paused ? (
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,
              zIndex: 1000,
            }}
            center>
            <View
              flex
              stretch
              onPress={() => {
                setPaused(true);
              }}
            />
          </View>
        ) : null}
      </View>
    </View>
  );
};

export default Row;
