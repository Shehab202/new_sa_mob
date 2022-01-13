/* eslint-disable react-native/no-inline-styles */
import React, {Component, useEffect, useState} from 'react';
import {
  ScrollView,
  Platform,
  PixelRatio,
  KeyboardAvoidingView,
} from 'react-native';
import Header from '../../components/Header';
import {connect, useSelector} from 'react-redux';
import {Wrapper, View, Text} from '../../ui';
import I18n from 'react-native-i18n';
import Chat from '../../chat/Chat';
import {API_ENDPOINT} from '../../configs';
import Axios from 'axios';
import LottieView from 'lottie-react-native';

const Conversation = (props) => {
  // const [loading, setLoading] = useState(false);
  // const lang = useSelector(state => state.lang.lang);
  // const token = useSelector(state => state.auth.token);
  const [friend, setFriend] = useState(null);

  useEffect(() => {
    // Axios.get(`${API_ENDPOINT}/chat`, {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //     'Accept-Language': lang,
    //   },
    // })
    //   .then(res => {
    //     setFriend(res.data.sender);
    //     setLoading(false);
    //   })
    //   .catch(error => {
    //     setLoading(false);
    //   });
  }, []);

  return (
    <Wrapper>
      <View flex stretch backgroundColor="white">
        <Header
          backgroundColor="white"
          subTitle={I18n.t('Talk to the administrator')}
          title={I18n.t('chat')}
        />
        {Platform.OS === 'ios' ? (
          <KeyboardAvoidingView
            style={{alignSelf: 'stretch', flex: 1}}
            behavior="padding"
            enabled>
            <Chat
              friend={friend}
              stopped={props.stopped}
              style={{marginBottom: 50}}
            />
          </KeyboardAvoidingView>
        ) : (
          <View flex stretch>
            <Chat friend={friend} stopped={props.stopped} />
          </View>
        )}
      </View>
    </Wrapper>
  );
};

export default Conversation;
