import React, {Component} from 'react';
import {Alert, Platform} from 'react-native';
import {connect} from 'react-redux';
import I18n from 'react-native-i18n';
import {logout} from '../actions/authActions';
import {View, Text, Icon, Image, Navigation, ScrollView, Button} from '../ui';
import ModalLogin from '../components/Modal/ModalLogin';
import Share from 'react-native-share';
import colors from '../ui/defaults/colors';
import axios from 'axios';
import {API_ENDPOINT} from '../configs';
import {setLang} from '../actions/lang';
import {Navigation as NativeNavigation} from 'react-native-navigation';
import {Switch} from 'react-native-gesture-handler';
import {isInCart} from '../actions/cart';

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
    onPress = () => {},
    numOfFruiends,
    num,
    iconSize,
    iconColor,
  ) => (
    <View flex stretch ph={5} row onPress={onPress}>
      <View flex={0.2} stretch center pv={5}>
        <Icon
          name={iconName}
          type={iconType}
          color={iconColor ? iconColor : colors.secondary}
          size={iconSize ? iconSize : 10}
        />
      </View>
      <View
        flex={0.8}
        stretch
        pl={5}
        row={numOfFruiends ? true : false}
        centerY={!numOfFruiends}
        centerX={numOfFruiends}>
        <Text color={iconColor ? iconColor : 'secondary'} bold>
          {name}
        </Text>
        {numOfFruiends && num > 0 && (
          <View
            backgroundColor={'red'}
            ph={4}
            borderRadius={10}
            mh={5}
            pt={Platform.OS === 'ios' ? 3 : undefined}>
            <Text color={'white'} size={5} stopTranslateNumbers>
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
              onPress: () => {},
              style: 'cancel',
            },
            {
              text: 'تسجيل الخروج',
              onPress: () => {
                this.props.logout();
              },
            },
          ],
          {cancelable: false},
        )
      : Alert.alert(
          'Logout',
          'Are you sure you want to sign out ?',
          [
            {
              text: 'cancel',
              onPress: () => {},
              style: 'cancel',
            },
            {
              text: 'logout',
              onPress: () => {
                this.props.logout();
              },
            },
          ],
          {cancelable: false},
        );
  }

  render() {
    let {token, user} = this.props;
    let {visibleModalLogin} = this.state;
    let shareOptions = {
      title: '',
      message: this.props.rtl
        ? 'انا ادعوك لإستخدام تطبيق الاسكافى' +
          '\n' +
          'android : ' +
          '\n' +
          this.props.company.androidUrl +
          '\n' +
          'ios : ' +
          '\n' +
          this.props.company.iosUrl
        : 'I invite you to use Aliscafi Application' +
          '\n' +
          'android : ' +
          '\n' +
          this.props.company.androidUrl +
          '\n' +
          'ios : ' +
          '\n' +
          this.props.company.iosUrl,
      url: '',
      subject: 'Share Link', //  for email
    };
    return (
      <View flex stretch backgroundColor="white">
        <ScrollView flex stretch>
          <View stretch m={10} center mt={20} bbw={2}>
            <Image
              source={
                user.image_with_base
                  ? {uri: user.image_with_base}
                  : require('../assets/images/logo.png')
              }
              stretch
              height={8}
              resizeMode={'contain'}
            />
            <View
              mt={10}
              reverse={!this.props.rtl}
              stretch
              backgroundColor={colors.secondary}
              row
              spaceBetween
              ph={4}
              pv={2}>
              <Text color="white">{'عربي'}</Text>
              <View stretch center>
                <Switch
                  trackColor={{false: '#767577', true: '#767577'}}
                  thumbColor={'white'}
                  ios_backgroundColor="transparent"
                  onValueChange={(value) => {
                    this.setState({isEnabled: value}, () => {
                      if (value) {
                        this.props.setLang('ar', true);
                      } else {
                        this.props.setLang('en', false);
                      }
                    });
                  }}
                  value={this.state.isEnabled}
                />
              </View>
              <Text color="white">{'English'}</Text>
            </View>
          </View>
          <View stretch height={1} backgroundColor={colors.primary} mb={10} />
          {!token ? (
            <Button
              stretch
              title={I18n.t('sign in')}
              backgroundColor={colors.primary}
              mh={15}
              bold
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
          )}

          {this.renderItem(
            I18n.t('department'),
            'nav-icon-grid',
            'Fontisto',
            () => {
              NativeNavigation.mergeOptions('bottomTabs', {
                bottomTabs: {
                  currentTabIndex: this.props.rtl ? 3 : 1,
                  // drawBehind: true,
                },
              });
              Navigation.closeMenu();
            },
            true,
            0,
            10,
          )}

          {this.renderItem(
            I18n.t('Our branches'),
            'map-marked-alt',
            'FontAwesome5',
            () => {
              Navigation.push('MyBranches');
            },
          )}

          {token
            ? this.renderItem(
                I18n.t('shopping basket'),
                'handbag',
                'SimpleLineIcons',
                () => {
                  Navigation.push('CartProducts');
                  Navigation.closeMenu();
                },
              )
            : null}

          {token
            ? this.renderItem(
                I18n.t('Notifications'),
                'notifications-none',
                'MaterialIcons',
                () => {
                  Navigation.push('Notifications');
                  Navigation.closeMenu();
                },
                true,
                this.props.NotificationsCount,
              )
            : null}

          {token
            ? this.renderItem(
                I18n.t('chat'),
                'chat',
                'Entypo',
                () => {
                  Navigation.push('Chat');
                  Navigation.closeMenu();
                },
                true,
                this.props.messageCount,
              )
            : null}

          {token
            ? this.renderItem(
                I18n.t('Edit profile'),
                'user-circle-o',
                'FontAwesome',
                () => {
                  Navigation.push('EditProfile');
                  Navigation.closeMenu();
                },
              )
            : null}

          {/* {this.renderItem(
            I18n.t('Settings'),
            'settings',
            'Feather',
            () => {
              Navigation.push('Settings')
            },
          )} */}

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
              .then((res) => {})
              .catch((error) => {});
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
                12,
                '#CE2323',
              )
            : null}
        </ScrollView>
        <ModalLogin
          visible={visibleModalLogin}
          changeState={() => {
            this.setState({visibleModalLogin: false});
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

export default connect(mapStateToProps, {logout, setLang, isInCart})(SideMenu);
