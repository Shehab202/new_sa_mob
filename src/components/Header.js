/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  Platform,
  Easing,
  Animated,
  StyleSheet,
  View as ReactView,
} from 'react-native';
import { View, Text, Navigation, Icon, Input, Image } from '../ui';
import { connect } from 'react-redux';
import { isInCart } from '../actions/cart';
import PushNotification from 'react-native-push-notification';
import I18n from 'react-native-i18n';
import ModalLogin from './Modal/ModalLogin';
import ModalAddOrder from './Modal/ModalAddOrder';
import ModalDoneSent from './Modal/ModalDoneSent';
import SubscribeModal from './Modal/SubscribeModal';
import Indicator from '../ui/Indicator';

class Header extends Component {
  static propTypes = {
    showMenu: PropTypes.bool,
    hideBack: PropTypes.bool,
  };

  state = {
    // the Green background default value
    defaultScaleValue: new Animated.Value(1),
    // the primary background default value
    searchScaleValue: new Animated.Value(0.01),
    // we will resolve the radius and diameter whitin onLayout callback
    radius: 0,
    diameter: 0,
    // it'll change zIndex after the animation is complete
    order: 'defaultFirst',
    isSearchActive: false,
    searchValue: '',
    spinValue: new Animated.Value(0),
    isVisible: false,
    bgcolor: false,
    total: 0,
    data: null,
    notifPressed: false,
    visibleModalLogin: false,
    visibleModalAddOrder: false,
    visibleModalDoneSent: false,
  };

  //
  onSearchOpenRequested = () => {
    this.animateBackground(this.state.searchScaleValue, () => {
      // this is what we need to do when the animation is completed
      this.state.defaultScaleValue.setValue(0.01);
      // move default background above the search background (higher zIndex)
      this.setState({ order: 'searchFirst' });
    });
  };
  onSearchCloseRequested = () => {
    this.animateBackground(this.state.defaultScaleValue, () => {
      // this is what we need to do when the animation is completed
      this.state.searchScaleValue.setValue(0.01);
      // move default bcakground under the search background (lower zIndex)
      this.setState({ order: 'defaultFirst' });
    });
  };
  onLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    // pythagorean
    const radius = Math.sqrt(Math.pow(height, 2) + Math.pow(width, 2));
    let diameter = radius * 2;
    // because there is issue in react native that we can't set scale value to 0, we need to use
    // 0.01 and it means we still see the point even if the scale set to 0.01
    const bgPosition = width - radius; // the correct left position of circle background
    // we need circle to be bigger, then we won't see the 0.01 scaled point (because it'll be
    // out of screen)
    const pointSize = diameter * 0.01;
    diameter += pointSize;

    this.setState({
      bgPosition,
      radius: diameter,
      diameter,
    });
  };
  animateBackground = (value, onComplete) => {
    Animated.timing(value, {
      toValue: 1,
      duration: 325,
      easing: Easing.bezier(0.0, 0.0, 0.2, 1),
      useNativeDriver: Platform.OS === 'android',
    }).start(onComplete);
  };

  renderAnimatedBackgrounds = (styles) => {
    const {
      diameter,
      bgPosition,
      radius,
      defaultScaleValue,
      searchScaleValue,
      order,
    } = this.state;
    const bgStyle = {
      position: 'absolute',
      top: -radius,
      width: diameter,
      height: diameter,
      borderRadius: radius,
    };

    const bgSearch = (
      <Animated.View
        key="searchBackground"
        style={[
          bgStyle,
          {
            left: bgPosition,
            backgroundColor: 'white',
            transform: [{ scale: searchScaleValue }],
          },
        ]}
      />
    );

    const bgDefault = (
      <Animated.View
        key="defaultBackground"
        style={[
          bgStyle,
          {
            right: bgPosition,
            backgroundColor: this.state.bgcolor && '#06134C',
            transform: [{ scale: defaultScaleValue }],
          },
        ]}
      />
    );

    let content = null;

    if (order === 'defaultFirst') {
      content = [bgDefault, bgSearch];
    } else {
      content = [bgSearch, bgDefault];
    }

    return <View style={StyleSheet.absoluteFill}>{content}</View>;
  };

  goBack = () => {
    Navigation.pop();
  };

  componentDidMount() {
    if (this.props.onRef) {
      this.props.onRef(this);
    }
  }

  componentWillUnmount() {
    if (this.props.onRef) {
      this.props.onRef(undefined);
    }
  }

  //
  back = () => {
    this.setState({ isSearchActive: false, searchValue: '' });
    this.onSearchCloseRequested();
    this.props.searchRes('');
  };
  //

  renderLeft = () => {
    const { showMenu, rtl, onBack, hideBack, showSearch } = this.props;
    return (
      <View row ml={5}>
        {!hideBack && (
          <Icon
            pv={5}
            ph={2}
            flip
            name={Platform.OS === 'ios' ? 'ios-arrow-back' : 'md-arrow-back'}
            type={'Ionicons'}
            size={12}
            // color={'secondary'}
            onPress={onBack ? () => onBack() : this.goBack}
          />
        )}
        {showMenu && (
          // <Icon
          //   pv={5}
          //   ph={2}
          //   flip
          //   name={'nav-icon-list-a'}
          //   type={'Fontisto'}
          //   size={10}
          //   color={'secondary'}
          //   onPress={() => Navigation.openMenu()}
          // />
          <Image
            source={
              rtl
                ? require('../assets/images/menu-left.png')
                : require('../assets/images/menu-right.png')
            }
            equalSize={6}
            resizeMode="contain"
            onPress={() => {
              Navigation.openMenu();
            }}
          />
        )}
        {showSearch && (
          <Icon
            ph={4}
            name="search"
            type="Feather"
            // color="secondary"
            size={9}
            onPress={() => {
              Navigation.push('Search');
            }}
          />
        )}
      </View>
    );
  };

  renderRight = () => {
    const {
      rtl,
      cartCount,
      showTakePhoto,
      showCart,
      showClose,
      showShare,
      loadingShare,
    } = this.props;
    return (
      <View
        row
        flex
        reverse
        mr={5}
        style={{ alignSelf: rtl ? 'flex-start' : 'flex-end' }}>
        {showCart && (
          <ReactView>
            {/* <Image source={require('../assets/images/Shoppers-icon.png')} width={6} height={5}
              onPress={() => Navigation.push({ name: 'CartProducts', passProps: {} })} /> */}
            <Icon
              ph={4}
              name="handbag"
              type="SimpleLineIcons"
              // color="secondary"
              size={9}
              center
              onPress={() => {
                Navigation.push({ name: 'CartProducts', passProps: {} });
              }}
            />
            {cartCount && cartCount > 0 ? (
              <Text
                style={{
                  textAlign: 'center',
                  position: 'absolute',
                  right: rtl ? -3 : undefined,
                  elevation: 3,
                  left: !rtl ? -3 : undefined,
                  top: -8,
                }}
                circleRadius={5}
                mh={1}
                size={5}
                color={'red'}
                elevation={2}
                center
                backgroundColor={'white'}
                onPress={() => {
                  Navigation.push({ name: 'CartProducts', passProps: {} });
                }}>
                {cartCount > 99 ? '99+' : cartCount}
              </Text>
            ) : null}
          </ReactView>
        )}
        {showClose && (
          <Icon
            type={'AntDesign'}
            name={'close'}
            size={7}
            circleRadius={8}
            pt={Platform.OS === 'ios' ? 3 : undefined}
            backgroundColor="#DCDCDC"
            m={4}
            onPress={() => {
              Navigation.pop();
            }}
          />
        )}
        {showTakePhoto && (
          <Icon
            // p={2}
            name="add-a-photo"
            type="MaterialIcons"
            color="secondary"
            size={10}
            onPress={() => {
              !this.props.token
                ? this.setState({ visibleModalLogin: true })
                : this.setState({ visibleModalAddOrder: true });
            }}
          />
        )}
        {showShare ? loadingShare ? <Indicator /> : <Icon name="share-variant" type="MaterialCommunityIcons" size={10} onPress={() => {
          this.props.share();
        }} /> : null}
      </View>
    );
  };

  getSearchData = () => {
    if (this.state.searchValue === '') {
    } else {
    }
  };

  render() {
    const {
      showSearch,
      backgroundColor,
      subTitle,
      showTakePhoto,
      title,
      tc,
      searchRes,
      homeImage,
      size,
      rtl,
    } = this.props;
    const { isSearchActive } = this.state;

    return (
      <>
        <View
          stretch
          onLayout={this.onLayout}
          elevation={this.props.elevation}
          backgroundColor={
            isSearchActive
              ? 'secondary'
              : backgroundColor
                ? backgroundColor
                : 'white'
          }
          row
          spaceBetween
          // ph={5}
          pv={this.props.small ? 3 : 5}>
          {showSearch ? this.renderAnimatedBackgrounds() : null}
          {this.state.isSearchActive ? (
            <View row stretch spaceBetween flex pv={1}>
              <Icon
                flip
                name={`${Platform.OS === 'ios' ? 'ios' : 'md'}-arrow-back`}
                type={'Ionicons'}
                size={12}
                color={'black'}
                onPress={this.back}
                p={5}
              />
              <View stretch flex>
                <Input
                  placeholder={'بحث'}
                  placeholderColor={'red'}
                  color={'red'}
                  backgroundColor={'yellow'}
                  size={7}
                  stretch
                  height={7}
                  flex
                  onChangeText={(value) => {
                    this.setState({ searchValue: value });
                    clearTimeout(this.searchTimeoutId);
                    this.searchTimeoutId = setTimeout(() => {
                      searchRes(value);
                    }, 500);
                  }}
                />
              </View>
              {!this.state.pressed && (
                <Icon
                  name="search"
                  type="Feather"
                  color="black"
                  size={10}
                  p={5}
                />
              )}
            </View>
          ) : (
              <React.Fragment>
                <View row centerY>
                  <View flex={0.2}>{this.renderLeft()}</View>
                  <View flex={0.6} row stretch center>
                    {homeImage ? (
                      <Image
                        source={require('../assets/images/logo.png')}
                        stretch
                        resizeMode="contain"
                        equalSize={11}
                      />
                    ) : (
                        <View stretch flex center>
                          <Text
                            color={tc ? tc : 'primaryText'}
                            size={size ? size : 7}
                            bold
                            mt={-2}
                            center
                            alignCenter
                            numberOfLines={this.props.longTitle ? 2 : 1}>
                            {title}
                          </Text>
                          {subTitle ? <Text size={6}>{subTitle}</Text> : null}
                        </View>
                      )}
                  </View>
                  <View flex={showTakePhoto ? 0.3 : 0.2}>
                    {this.renderRight()}
                  </View>
                </View>
              </React.Fragment>
            )}
        </View>
        {showTakePhoto && (
          <>
            <ModalLogin
              visible={this.state.visibleModalLogin}
              changeState={() => {
                this.setState({ visibleModalLogin: false });
              }}
            />
            <ModalAddOrder
              visible={this.state.visibleModalAddOrder}
              changeState={() => {
                this.setState({ visibleModalAddOrder: false });
              }}
              onDone={() => {
                this.setState({ visibleModalAddOrder: false });
                setTimeout(() => {
                  this.setState({ visibleModalDoneSent: true });
                }, 500);
              }}
            />
            <ModalDoneSent
              visible={this.state.visibleModalDoneSent}
              changeState={() => {
                this.setState({ visibleModalDoneSent: false });
              }}
            />
          </>
        )}
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    cartCount: state.cart.productsCount,
    rtl: state.lang.rtl,
    inCart: state.cart.inCart,
    token: state.auth.token,
  };
};

export default connect(mapStateToProps, { isInCart })(Header);
