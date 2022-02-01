/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import { SafeAreaView, Dimensions, Platform } from 'react-native';
import { MenuProvider } from 'react-native-popup-menu';
import { connect } from 'react-redux';
import SplashScreen from 'react-native-splash-screen';
import colors from './defaults/colors';
import { View, Image, Text } from '../ui';
import LottieView from 'lottie-react-native';
import I18n from 'react-native-i18n';
import {
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from 'react-query';

const queryClient = new QueryClient();

const { width, height } = Dimensions.get('screen');

class Wrapper extends Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    SplashScreen.hide();
  }

  render() {
    const {
      children,
      loading,
      noSafeAreaView,
      saveColor,
      loadingBackgroundColor,
    } = this.props;
    return (
      <>
        <QueryClientProvider client={queryClient}>
          {noSafeAreaView && Platform.OS === 'ios' ? (
            <View flex stretch backgroundColor={saveColor ? saveColor : 'bg'}>
              {children}
              {loading ? (
                <View
                  flex
                  stretch
                  center
                  backgroundColor={
                    loadingBackgroundColor ? loadingBackgroundColor : null
                  }
                  style={{
                    position: 'absolute',
                    width,
                    height: height * 0.9,
                    bottom: 0,
                  }}>
                  <LottieView
                    source={require('../assets/loading.json')}
                    autoPlay
                    loop
                    style={{
                      width: width * 0.2,
                      height: height * 0.2,
                    }}
                  />
                </View>
              ) : null}
            </View>
          ) : (
            <SafeAreaView
              style={[
                {
                  flex: 1,
                  alignSelf: 'stretch',
                  backgroundColor: saveColor ? saveColor : colors.statusBar,
                },
              ]}>
              {children}
              {loading ? (
                <View
                  flex
                  stretch
                  center
                  backgroundColor={
                    loadingBackgroundColor ? loadingBackgroundColor : null
                  }
                  style={{
                    position: 'absolute',
                    width,
                    height: height * 0.9,
                    bottom: 0,
                  }}>
                  <LottieView
                    source={require('../assets/loading.json')}
                    autoPlay
                    loop
                    style={{
                      width: width * 0.2,
                      height: height * 0.2,
                    }}
                  />
                </View>
              ) : null}
            </SafeAreaView>
          )}
          {!this.props.isConnected ? (
            <View
              flex
              stretch
              center
              backgroundColor={'white'}
              style={{
                position: 'absolute',
                width,
                height: height * 0.9,
                bottom: 0,
              }}>
              {/* <Image
              source={require('../assets/images/errorConection.png')}
              width={100}
              height={30}
              resizeMode="contain"
            /> */}
              <Text mt={5}>
                {I18n.t('Error no internet connection')}
              </Text>
              <Text color="secondary" onPress={() => { }} mv={5}>
                {I18n.t('try again')}
              </Text>
            </View>
          ) : null}
        </QueryClientProvider>
      </>
    );
  }
}

const mapStateToProps = state => ({
  isConnected: state.network.isConnected,
});

export default connect(mapStateToProps)(Wrapper);
