import React, { Component } from 'react';
import { Alert, Platform } from 'react-native';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import { logout } from '../actions/authActions';
import { View, Text, Icon, Image, Navigation, ScrollView, Button } from '../ui';
import ModalLogin from '../components/Modal/ModalLogin';
import Share from 'react-native-share';
import colors from '../ui/defaults/colors';
import axios from 'axios';
import { API_ENDPOINT } from '../configs';
import { setLang } from '../actions/lang';
import { Navigation as NativeNavigation } from 'react-native-navigation';
import { Switch } from 'react-native-gesture-handler';
import { isInCart } from '../actions/cart';

class SideMenu extends Component {
  constructor(props) {
    super(props);
    this.state = {
      logout: false,
      showDetail: false,
      friends: 0,
      modalLogin: false,
      data: null,
      visibleModalLogin: false,
      isEnabled: props.rtl,
    };
    this.passInput = React.createRef();
  }

  renderItem = (
    name,
    iconName,
    iconType,
    onPress = () => { },
    numOfFruiends,
    num,
    iconSize,
    iconColor,
    image,
  ) => (
    <View flex stretch ph={5} row onPress={onPress}>
      <View stretch center pv={4}>
        {image ? <Image source={require('../assets/images/offers.png')} equalSize={7} /> : <Icon
          name={iconName}
          type={iconType}
          color={iconColor ? iconColor : colors.primaryText}
          size={iconSize ? iconSize : 10}
        />}
      </View>
      <View
        flex
        stretch
        pl={4}
        row={numOfFruiends ? true : false}
        centerY={!numOfFruiends}
        centerX={numOfFruiends}>
        <Text color={iconColor ? iconColor : 'primaryText'} bold size={6.5} mt={-1}>
          {name}
        </Text>
        {numOfFruiends && num > 0 && (
          <View
            backgroundColor={'thirdly'}
            ph={4}
            borderRadius={10}
            mh={5}
            pt={Platform.OS === 'ios' ? 3 : undefined}>
            <Text color={'white'} size={5} mt={-1} stopTranslateNumbers>
              {num + ''}
            </Text>
          </View>
        )}
      </View>
    </View>
  );

  renderModalLogout() {
    return this.props.rtl
      ? Alert.alert(
        'تسجيل الخروج',
        'هل انت متأكد من تسجيل الخروج ؟',
        [
          {
            text: 'الغاء',
            onPress: () => { },
            style: 'cancel',
          },
          {
            text: 'تسجيل الخروج',
            onPress: () => {
              this.props.logout();
            },
          },
        ],
        { cancelable: false, userInterfaceStyle: 'light' },
      )
      : Alert.alert(
        'Logout',
        'Are you sure you want to sign out ?',
        [
          {
            text: 'cancel',
            onPress: () => { },
            style: 'cancel',
          },
          {
            text: 'logout',
            onPress: () => {
              this.props.logout();
            },
          },
        ],
        { cancelable: false, userInterfaceStyle: 'light' },
      );
  }

  render() {
    let { token, user, rtl } = this.props;
    let { visibleModalLogin } = this.state;
    let shareOptions = {
      title: '',
      message: this.props.rtl
        ? `${typeof this.props.company.inviteText === 'object' ? this.props.company.inviteText.ar : this.props.company.inviteText}` +
        '\n' +
        I18n.t('android') +
        '\n' +
        this.props.company.androidUrl +
        '\n' +
        I18n.t('ios') +
        '\n' +
        this.props.company.iosUrl
        : `${typeof this.props.company.inviteText === 'object' ? this.props.company.inviteText.en : this.props.company.inviteText}` +
        '\n' +
        I18n.t('android') +
        '\n' +
        this.props.company.androidUrl +
        '\n' +
        I18n.t('ios') +
        '\n' +
        this.props.company.iosUrl,
      url: '',
      subject: 'Share Link', //  for email
    };
    return (
      <View flex stretch backgroundColor="bg">
        <ScrollView flex stretch mb={0}>
          <View stretch center mb={6} mt={8}>
            <Image
              source={
                user.image_with_base
                  ? { uri: user.image_with_base }
                  : require('../assets/images/logo.png')
              }
              equalSize={30}
              resizeMode={'contain'}
            />
            <View
              mt={8}
              stretch
              row
              center
              spaceBetween
              mh={5}>
              <View stretch flex pv={2} mh={5} center onPress={() => {
                if (!rtl) {
                  this.props.setLang('ar', true);
                }
              }} backgroundColor={rtl ? 'secondary' : '#D8D8D8'} borderRadius={8}>
                <Text color={rtl ? "white" : "secondaryText"} size={6.5} mt={-4}>{'عربي'}</Text>
              </View>
              <View mh={2} />
              <View stretch flex pv={2} mh={5} center onPress={() => {
                if (rtl) {
                  this.props.setLang('en', false);
                }
              }} backgroundColor={!rtl ? 'secondary' : '#D8D8D8'} borderRadius={8}>
                <Text color={!rtl ? "white" : "secondaryText"} size={6.5} mt={-2}>{'English'}</Text>
              </View>
            </View>
          </View>
          <View stretch height={1} backgroundColor={colors.secondary} mb={5} />
          {!token ? (
            <Button
              stretch
              title={I18n.t('sign in')}
              backgroundColor={colors.secondary}
              borderRadius={10}
              pv={1}
              size={6}
              mh={30}
              onPress={() => Navigation.push('Login')}
            />
          ) : null}
          {this.renderItem(
            I18n.t('Home'),
            'home-outline',
            'MaterialCommunityIcons',
            () => {
              NativeNavigation.mergeOptions('bottomTabs', {
                bottomTabs: {
                  currentTabIndex: this.props.rtl ? 4 : 0,
                  // drawBehind: true,
                },
              });
              Navigation.closeMenu();
            },
            false,
            0,
            12,
          )}

          {this.renderItem(
            I18n.t('whoAreWe'),
            'alert-circle',
            'Feather',
            () => {
              Navigation.push('WhoAreWe');
            },
            true,
            0,
            10,
          )}

          {this.renderItem(
            I18n.t('ourService'),
            'text-subject',
            'MaterialCommunityIcons',
            () => {
              Navigation.push('OurServices');
            },
            true,
            0,
            11,
          )}

          {/* {this.renderItem(
            I18n.t('importSteps'),
            'touch-app',
            'MaterialIcons',
            () => {
              Navigation.push('Steps');
            },
            true,
            0,
            11,
          )} */}

          {this.renderItem(
            I18n.t('commonQuestions'),
            'help-circle-outline',
            'MaterialCommunityIcons',
            () => {
              Navigation.push('FAQ');
            },
            true,
            0,
            11,
          )}

          {token ? this.renderItem(
            I18n.t('followedOffers'),
            'file-edit-outline',
            'MaterialCommunityIcons',
            () => {
              Navigation.push('Subscriptions');
            },
            true,
            0,
            11,
            null,
            true
          ) : null}

          {token ? this.renderItem(
            I18n.t('Notifications'),
            'bell',
            'SimpleLineIcons',
            () => {
              Navigation.push('Notifications');
            },
            true,
            this.props.NotificationsCount,
            10,
          ) : null}

          {/* {this.renderItem(
            I18n.t('clientOpinions'),
            'chat',
            'MaterialIcons',
            () => {
              Navigation.push('ClientOpinion');
            },
            true,
            0,
            11,
          )} */}

          {this.renderItem(
            I18n.t('Our branches'),
            'map-marked-alt',
            'FontAwesome5',
            () => {
              Navigation.push('MyBranches');
            },
            true,
            0,
            9,
          )}

          {this.renderItem(
            I18n.t('Instructions for use'),
            'file-text',
            'Feather',
            () => {
              Navigation.push('HowToUse');
            },
            true,
            0,
            9,
          )}

          {this.renderItem(
            I18n.t('contactUs'),
            'headset',
            'MaterialCommunityIcons',
            () => {
              Navigation.push('ContactUs');
              Navigation.closeMenu();
            },
          )}

          {this.renderItem(I18n.t('shareApp'), 'share-2', 'Feather', () => {
            axios
              .post(`${API_ENDPOINT}/companies/share`)
              .then((res) => { })
              .catch((error) => { });
            Share.open(shareOptions);
            // Navigation.closeMenu();
          })}

          {token
            ? this.renderItem(
              I18n.t('sign out'),
              'log-out',
              'Feather',
              () => {
                this.renderModalLogout();
                Navigation.closeMenu();
              },
              true,
              0,
              10,
              'thirdly',
            )
            : null}

          <View stretch style={{ justifyContent: 'flex-end' }} mt={2}>
            <View stretch center backgroundColor="#D8D8D8" pv={3} ph={4}>
              <Text color="primary" size={5.5}>{`${I18n.t('appRegister')} ${I18n.t('appRegisterNumber')}`}</Text>
            </View>
          </View>
        </ScrollView>
        <ModalLogin
          visible={visibleModalLogin}
          changeState={() => {
            this.setState({ visibleModalLogin: false });
          }}
        />
      </View>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    rtl: state.lang.rtl,
    lang: state.lang.lang,
    user: state.auth.user,
    token: state.auth.token,
    company: state.company.company,
    sideMenu: state.list.sideMenu,
    home: state.list.home,
    processing: state.auth.processing,
    cartCount: state.cart.productsCount,
    NotificationsCount: state.socket.NotificationsCount,
    messageCount: state.count.messageCount,
  };
};

export default connect(mapStateToProps, { logout, setLang, isInCart })(SideMenu);
