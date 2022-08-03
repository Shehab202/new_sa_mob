/* eslint-disable prettier/prettier */
import React from 'react';
import {BackHandler, Platform, Dimensions, Keyboard} from 'react-native';
import {Navigation as NativeNavigation} from 'react-native-navigation';
import {gestureHandlerRootHOC} from 'react-native-gesture-handler';
import store from '../store';
import {Provider} from 'react-redux';
import colors from './defaults/colors';
import {showInfo, showSuccess} from './utils/localNotifications';
import {QueryClient, QueryClientProvider} from 'react-query';
// import I18n from 'react-native-i18n';
// import {CHANGE_MENU_STATUS} from '../actions/types';

const {width} = Dimensions.get('window');
const client = new QueryClient();

class Navigation {
  static MAIN_STACK = 'MAIN_STACK';
  static ORDER_STACK = 'ORDER_STACK';
  static menuComponentId = 0;

  static INITED = false;

  static lastCommand = '';

  static currentTabID = '';

  static modalIsOn = false;

  static currentScreen = '';

  static prevScreen = '';

  static backHandler;

  static didAppearListener;

  static commandCompletedListener;

  static keyboardDidHideListener;

  static keyboardDidShowListener;

  static reshowOverlay;

  static overlayCompId;

  static didDisappearListener;
  static rtl = true;
  static count = 0;
  constructor() {
    throw new Error('Cannot construct singleton');
  }

  static setNavigationDefaultOptions = () => {
    NativeNavigation.setDefaultOptions({
      statusBar: {
        visible: true,
        style: 'dark',
        // drawBehind:true,
        backgroundColor: colors.statusBar,
      },
      topBar: {
        drawBehind: true,
        visible: false,
        animate: false,
      },
      layout: {
        backgroundColor: 'transparent',
        orientation: ['portrait'],
      },
      bottomTab: {
        selectedIconColor: colors.secondary,
        selectedTextColor: colors.secondary,
        textColor: colors.secondaryText,
        // fontWeight:"bold",
        fontSize: Platform.OS === 'ios' ? 9 : 12,
        iconColor: colors.secondaryText,
        fontFamily:
          Platform.OS === 'ios' ? 'Dubai-Medium' : 'Helvetica_Neue_LT_Arabic',
      },
      bottomTabs: {
        titleDisplayMode: 'alwaysShow', //alwaysHide ،showWhenActive, alwaysShow
        visible: true,
        // hideShadow: true,
        backgroundColor: 'white',
        elevation: 5,
      },
      // animations: {
      //   push: {
      //     waitForRender: true,
      //   },
      //   showModal: {
      //     waitForRender: true,
      //   },
      // },
    });

    //this.showOverlay()
  };

  // static showOverlay() {
  //   NativeNavigation.showOverlay({
  //     component: {
  //       name: 'HomeIcon',
  //       passProps: {},
  //       options: {
  //         statusBar: {},
  //         overlay: {
  //           interceptTouchOutside: false,
  //         },
  //         statusBar: {
  //           drawBehind: true
  //         }
  //       },
  //     },
  //   }).then((value) => {
  //     this.overlayCompId = value
  //   });
  // }

  static hideOverlay() {
    if (this.overlayCompId) {
      NativeNavigation.dismissOverlay(this.overlayCompId);
      this.overlayCompId = null;
    }
  }

  // register screen with  gesturHandler
  static registerScreen(name, MyScreen, noWrap) {
    // NativeNavigation.registerComponentWithRedux(
    //   name,
    //   !noWrap ? () => gestureHandlerRootHOC(() => (
    //     <QueryClientProvider client={client}>
    //       <MyScreen />
    //     </QueryClientProvider>
    //   )) : () => MyScreen,
    //   Provider,
    //   store,
    // );

    NativeNavigation.registerComponent(`${name}`, () => props => {
      const Hoc = gestureHandlerRootHOC(() => (
        <Provider store={store}>
          <QueryClientProvider client={client}>
            <MyScreen {...props} />
          </QueryClientProvider>
        </Provider>
      ));
      return <Hoc />;
    });
  }
  // static registerComponent(name, component) {
  //   NativeNavigation.registerComponent(
  //     name,
  //     () => gestureHandlerRootHOC(component),
  //     Provider,
  //     store,
  //   );
  // }

  static registerBackHandlerListener = () => {
    Navigation.backHandler = BackHandler;
    Navigation.backHandler.addEventListener('hardwareBackPress', async () => {
      try {
        await Navigation.pop();
      } catch (error) {
        if (this.count === 0) {
          this.count += 1;
          showInfo(
            this.rtl
              ? 'انقر نقرا سريعا مرة أخري للخروج'
              : 'Press back again to exit the app',
          );
        } else if (this.count === 1) {
          BackHandler.exitApp();
        }
        setTimeout(() => {
          this.count = 0;
        }, 2000);
        return false;
      }

      return true;
    });
  };

  static clearBackHandlerListener = () => {
    if (Navigation.backHandler) {
      this.backHandler.removeEventListener();
    }
  };

  static registerDidAppearListener = () => {
    Navigation.didAppearListener =
      NativeNavigation.events().registerComponentDidAppearListener(
        ({componentId, componentName}) => {
          // if(componentName === "Home" ||
          //  componentName === "Products" ||
          //  componentName === "Help" ||
          //  componentName === "More"
          //  ){

          //    this.showOverlay()
          // }
          // else{
          //   this.hideOverlay()
          // }

          Navigation.currentScreen = componentName;
          this.currentComponentId = componentId;
        },
      );
  };

  static clearDidAppearListener = () => {
    if (Navigation.didAppearListener) {
      Navigation.didAppearListener.remove();
    }
  };

  static registerDidDisappearListener = () => {
    Navigation.didDisappearListener =
      NativeNavigation.events().registerComponentDidDisappearListener(
        ({componentName}) => {
          console.log('comp disappera listner :', componentName);
          Navigation.prevScreen = componentName;
        },
      );
  };

  static clearDidDisappearListener = () => {
    if (Navigation.didDisappearListener) {
      Navigation.didDisappearListener.remove();
    }
  };

  static registerCommandCompletedListener = () => {
    Navigation.commandCompletedListener =
      NativeNavigation.events().registerCommandCompletedListener(
        ({commandId}) => {
          Navigation.lastCommand = commandId.replace(/[0-9]/g, '');

          if (Navigation.lastCommand === 'showModal') {
            Navigation.modalIsOn = true;
          } else if (
            Navigation.lastCommand === 'dismissModal' ||
            Navigation.lastCommand === 'dismissAllModals'
          ) {
            Navigation.modalIsOn = false;
          }
        },
      );
  };

  static clearCommandCompletedListener = () => {
    if (Navigation.commandCompletedListener) {
      Navigation.commandCompletedListener.remove();
    }
  };

  static getScreenLayout = (layout, bt) => {
    // cosnt screenName = '';

    if (typeof layout === 'string') {
      return {
        component: {
          name: layout,
          options: {
            statusBar: {
              backgroundColor: bt ? 'transparent' : 'white',
              style: 'dark',
              drawBehind: bt,
            },
          },
        },
      };
    }
    if (typeof layout === 'object') {
      return {
        component: {
          name: layout.name,
          passProps: layout.passProps,
          options: {
            statusBar: {
              backgroundColor: bt ? 'transparent' : colors.statusBar,
              style: 'dark',
              drawBehind: bt,
            },
          },
        },
      };
    }
  };

  static getBottomTabsLayout = layout => {
    if (typeof layout !== 'object') {
      return null;
    }
    if (!layout.bottomTabs) {
      return null;
    }

    const children = layout.bottomTabs.map((tab, index) => {
      // if (index === 0) {
      return {
        stack: {
          id: tab.screen,
          children: [
            {
              component: {
                id: tab.screen,
                name: tab.screen,
                options: layout.options
                  ? {
                      bottomTab: {
                        ...layout.options.bottomTab,
                        icon: tab.icon,
                        text: tab.text,
                      },
                    }
                  : {
                      bottomTab: {
                        icon: tab.icon,
                        text: tab.text,
                      },
                    },
              },
            },
          ],
        },
      };
      // } else {
      //   return {
      //     component: {
      //       id: tab.screen,
      //       name: tab.screen,
      //       passProps: tab.passProps,
      //       options: {
      //         bottomTab: {
      //           // text: tab.label,
      //           icon: tab.icon,
      //           iconInsets: tab.icon,
      //           dotIndicator: {color: 'red', visible: true},
      //           IconInsets: {bottom: 0},
      //           badge: 5,
      //           selectedIcon: 50,
      //         },
      //         bottomTabs: {
      //           visible: true,
      //         },
      //       },
      //     },
      //   };
      // }
    });

    return {
      bottomTabs: {
        id: 'bottomTabs',
        children: children,
      },
    };
  };

  static getSideMenuLayout = layout => {
    if (typeof layout !== 'object') {
      return null;
    }
    if (!layout.sideMenu) {
      return null;
    }

    const menu = {};

    if (typeof layout.rtl === 'boolean') {
      if (layout.rtl) {
        menu.right = {
          component: {
            name: layout.sideMenu,
            options: {
              statusBar: {backgroundColor: colors.statusBar, style: 'dark'},
            },
          },
        };
        Navigation.menuDirection = 'right';
      } else {
        menu.left = {
          component: {
            name: layout.sideMenu,
            options: {
              statusBar: {backgroundColor: colors.statusBar, style: 'dark'},
            },
          },
        };
        Navigation.menuDirection = 'left';
      }
    } else if (Navigation.menuDirection) {
      if (Navigation.menuDirection === 'right') {
        menu.right = {
          component: {
            name: layout.sideMenu,
            options: {
              statusBar: {backgroundColor: colors.statusBar, style: 'dark'},
            },
          },
        };
      } else if (Navigation.menuDirection === 'left') {
        menu.left = {
          component: {
            name: layout.sideMenu,
            options: {
              statusBar: {backgroundColor: colors.statusBar, style: 'dark'},
            },
          },
        };
      }
    }

    Navigation.menuComponentId += 1;

    const MainLayout = layout.bottomTabs
      ? Navigation.getBottomTabsLayout(layout)
      : Navigation.getScreenLayout(layout);

    return {
      sideMenu: {
        id: `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        center: {
          stack: {
            children: [{...MainLayout}],
          },
        },
        ...menu,
        options: {
          statusBar: this.defaultStatusBar,
          sideMenu: {
            left: {
              width: width * 0.75,
              // height: height * 0.9,
            },
            right: {
              width: width * 0.75,
              // height: height * 0.9,
            },
          },
        },
      },
    };
  };

  static init = (initialStack, layout, bt) => {
    if (this.INITED) {
      this.clearBackHandlerListener();
      this.clearCommandCompletedListener();
      this.clearDidAppearListener();
      this.clearDidDisappearListener();
      this.keyboardDidShowListener.remove();
      this.keyboardDidHideListener.remove();
    }
    Navigation.modalIsOn = false;
    this.initialStack = initialStack;
    this.currentStack = initialStack;
    this.mainLayout = null;
    this.mainStack = initialStack;

    // /listener
    this.registerBackHandlerListener();
    this.registerCommandCompletedListener();
    this.registerDidAppearListener();
    this.registerDidDisappearListener();
    this.keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        if (this.reshowOverlay) {
          // this.showOverlay()
          this.reshowOverlay = null;
        }
      },
    );
    this.keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        if (this.overlayCompId) {
          this.reshowOverlay = true;
          // this.hideOverlay()
        }
      },
    );

    this.mainLayoutRaw = layout;
    this.mainLayout = Navigation.getLayout(layout, bt);
    this.rtl = layout.rtl;
    Navigation.currentScreen = '';
    // if (bt) {
    //   NativeNavigation.setRoot({
    //     root: this.mainLayout,
    //   });
    // }
    // else {

    NativeNavigation.setRoot({
      root: {
        stack: {
          id: initialStack,
          children: [this.mainLayout],
        },
      },
    }).then(stackName => {
      if (stackName === 'Home') {
        // this.showOverlay()
      }
    });
    // }
    this.INITED = true;
  };

  // if setMainLayout = true, layout must be defined
  static setStackRoot = (layout, stack, setMainLayout) => {
    try {
      if (setMainLayout && !layout) {
        throw new Error('Navigation.setStackRoott() ERROR');
      }
    } catch (error) {
      return;
    }

    // const newLayout = layout
    //   ? Navigation.getLayout(layout)
    //   : Navigation.getLayout(this.mainLayoutRaw);

    const newLayout = layout
      ? Navigation.getLayout(layout)
      : Navigation.getLayout(this.mainLayoutRaw);
    if (setMainLayout) {
      this.mainLayoutRaw = layout;
      this.mainLayout = newLayout;
    }

    NativeNavigation.setStackRoot(stack || this.mainStack, newLayout);
  };

  static getLayout = (layout, bt) =>
    Navigation.getSideMenuLayout(layout) ||
    Navigation.getBottomTabsLayout(layout) ||
    Navigation.getScreenLayout(layout, bt);

  static setTab = componentId => {
    Navigation.currentTabID = componentId;
  };

  static getTab = () => {
    return Navigation.currentTabID;
  };

  static popTo = async componentId => {
    NativeNavigation.popTo(componentId);
  };

  static updateProps = async (compId, passProps) => {
    NativeNavigation.updateProps(compId, passProps);
  };
  static push = async (layout, bt, go, modal) => {
    if (layout.bottomTabs) {
      let bottomTabsLayout = Navigation.getLayout(layout);
      let compId = '';
      if (this.rtl) {
        compId = 'Menu';
      } else {
        compId = 'Home';
      }
      bottomTabsLayout.bottomTabs.id = 'bottomTabs2';
      const componentId =
        Platform.OS === 'ios'
          ? this.currentComponentId || this.currentStack
          : this.currentStack;
      await NativeNavigation.push(componentId, bottomTabsLayout);
      return;
    }
    this.hideOverlay();
    const screenName = typeof layout === 'string' ? layout : layout.name;
    const passProps = typeof layout === 'string' ? {} : layout.passProps;
    const stackName = typeof layout === 'object' ? layout.stackName : null;
    // if (!go) {
    //   if (screenName === Navigation.currentScreen) {
    //     return;
    //   }
    // }
    Navigation.currentScreen = screenName;

    if (modal) {
      await NativeNavigation.showModal({
        stack: {
          id: stackName,
          children: [
            {
              component: {
                name: screenName,
                passProps,
                options: {
                  statusBar: {
                    backgroundColor: bt ? 'transparent' : colors.statusBar,
                    style: 'dark',
                    drawBehind: bt,
                    hideWithTopBar: bt,
                  },
                  modalPresentationStyle: 'fullScreen',
                  swipeToDismiss: false,
                  animations: {
                    showModal: {
                      alpha: {
                        from: 0,
                        to: 1,
                        duration: 300,
                      },
                    },
                  },
                },
              },
            },
          ],
        },
      });
      this.currentStack = stackName;
      Navigation.modalIsOn = true;
    } else {
      const componentId =
        Platform.OS === 'ios'
          ? this.currentComponentId || this.currentStack
          : this.currentStack;
      await NativeNavigation.push(componentId, {
        component: {
          name: screenName,
          passProps,
          options: {
            statusBar: {
              backgroundColor: bt ? 'transparent' : colors.statusBar,
              style: 'dark',
              drawBehind: bt,
              hideWithTopBar: bt,
            },
            bottomTabs: {
              visible: false,
            },
            // sideMenu: !store.getState().lang.rtl
            //   ? {
            //       left: {
            //         enabled: false,
            //         visible: false,
            //       },
            //     }
            //   : {
            //       right: {
            //         enabled: false,
            //         visible: false,
            //       },
            //     },
          },
        },
      });
    }
  };

  static pop = async () => {
    const componentId =
      Platform.OS === 'ios'
        ? this.currentComponentId || this.currentStack
        : this.currentStack;
    if (
      componentId === 'Products' ||
      componentId === 'Help' ||
      componentId === 'More'
    ) {
      NativeNavigation.mergeOptions('bottomTabs', {
        bottomTabs: {
          currentTabIndex: store.getState().lang.rtl ? 3 : 1,
          visible: true,
          drawBehind: true,
        },
      });
      return;
    }
    if (Navigation.modalIsOn && this.currentStack === this.initialStack) {
      NativeNavigation.dismissAllModals();
      return;
    }

    try {
      await NativeNavigation.pop(componentId);
    } catch (error) {
      if (Navigation.modalIsOn) {
        this.currentStack = this.initialStack;
        NativeNavigation.dismissAllModals();
      } else {
        throw error;
      }
    }
  };

  static showModal = layout => {
    const resolvedLayout = Navigation.getLayout(layout);

    NativeNavigation.showModal({
      stack: {
        children: [resolvedLayout],
      },
    });
  };

  static dismissBranchStack = async () => {
    await NativeNavigation.dismissAllModals();
  };

  static dismissAllModal = async () => {
    await NativeNavigation.dismissAllModals();
  };

  static openMenu = () => {
    if (Navigation.menuDirection === 'right') {
      NativeNavigation.mergeOptions(
        `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        {
          sideMenu: {
            right: {
              visible: true,
            },
          },
        },
      );
    } else if (Navigation.menuDirection === 'left') {
      NativeNavigation.mergeOptions(
        `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        {
          sideMenu: {
            left: {
              visible: true,
            },
          },
        },
      );
    }
  };

  static closeMenu = () => {
    if (Navigation.menuDirection === 'right') {
      NativeNavigation.mergeOptions(
        `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        {
          sideMenu: {
            right: {
              visible: false,
            },
          },
        },
      );
    } else if (Navigation.menuDirection === 'left') {
      NativeNavigation.mergeOptions(
        `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        {
          sideMenu: {
            left: {
              visible: false,
            },
          },
        },
      );
    }
  };

  static enableMenu = async () => {
    if (Navigation.menuDirection === 'left') {
      await NativeNavigation.mergeOptions(
        `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        {
          sideMenu: {
            left: {
              enabled: true,
            },
          },
        },
      );
    } else if (Navigation.menuDirection === 'right') {
      await NativeNavigation.mergeOptions(
        `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        {
          sideMenu: {
            right: {
              enabled: true,
            },
          },
        },
      );
    }
  };

  static disableMenu = async () => {
    if (Navigation.menuDirection === 'right') {
      await NativeNavigation.mergeOptions(
        `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        {
          sideMenu: {
            right: {
              visible: false,
              enabled: false,
            },
          },
        },
      );
    } else if (Navigation.menuDirection === 'left') {
      await NativeNavigation.mergeOptions(
        `MAIN_SIDE_MENU${Navigation.menuComponentId}`,
        {
          sideMenu: {
            left: {
              visible: false,
              enabled: false,
            },
          },
        },
      );
    }
  };

  static navigateToHome = rtl => {
    Navigation.init(
      'Home',
      {
        rtl,
        sideMenu: 'SideMenu',
        bottomTabs: [
          {
            screen: 'Home',
            icon:
              Platform.OS === 'ios'
                ? require('../assets/images/Tabs/homeIos1.png')
                : require('../assets/images/Tabs/home.png'),
            text: 'Home',
          },
          {
            screen: 'Categories',
            icon:
              Platform.OS === 'ios'
                ? require('../assets/images/Tabs/shopIos1.png')
                : require('../assets/images/Tabs/shop.png'),
            text: 'Categories',
          },
          {
            screen: 'MyOrders',
            icon:
              Platform.OS === 'ios'
                ? require('../assets/images/Tabs/repairingIos1.png')
                : require('../assets/images/Tabs/repairing.png'),
            text: 'My Orders',
          },
          {
            screen: 'Favorite',
            icon:
              Platform.OS === 'ios'
                ? require('../assets/images/Tabs/auctionIos1.png')
                : require('../assets/images/Tabs/auction.png'),
            text: 'Favorite',
          },
          {
            screen: 'MyAccount',
            icon:
              Platform.OS === 'ios'
                ? require('../assets/images/Tabs/dotIos1.png')
                : require('../assets/images/Tabs/dot.png'),
            text: 'My Account',
          },
        ],
      },
      false,
    );
    NativeNavigation.mergeOptions('bottomTabs', {
      bottomTabs: {
        currentTabIndex: 0,
      },
    });
    // Navigation.currentTabID = 0;
  };

  static navigateToHomeAr = rtl => {
    Navigation.currentTabID = '';
    Navigation.init('Home', {
      rtl,
      sideMenu: 'SideMenu',
      bottomTabs: [
        {
          screen: 'MyAccount',
          icon:
            Platform.OS === 'ios'
              ? require('../assets/images/Tabs/dotIos1.png')
              : require('../assets/images/Tabs/dot.png'),
          text: 'حسابي',
        },
        {
          screen: 'Favorite',
          icon:
            Platform.OS === 'ios'
              ? require('../assets/images/Tabs/auctionIos1.png')
              : require('../assets/images/Tabs/auction.png'),
          text: 'المفضلة',
        },
        {
          screen: 'MyOrders',
          icon:
            Platform.OS === 'ios'
              ? require('../assets/images/Tabs/repairingIos1.png')
              : require('../assets/images/Tabs/repairing.png'),
          text: 'طلباتي',
        },
        {
          screen: 'Categories',
          icon:
            Platform.OS === 'ios'
              ? require('../assets/images/Tabs/shopIos1.png')
              : require('../assets/images/Tabs/shop.png'),
          text: 'الأقسام',
        },
        {
          screen: 'Home',
          icon:
            Platform.OS === 'ios'
              ? require('../assets/images/Tabs/homeIos1.png')
              : require('../assets/images/Tabs/home.png'),
          text: 'الرئيسية',
        },
      ],
    });
    NativeNavigation.mergeOptions('bottomTabs', {
      bottomTabs: {
        currentTabIndex: 4,
      },
    });
    // Navigation.currentTabID = 4;
  };

  static navigateToAuth = () => {
    Navigation.init(Navigation.MAIN_STACK, 'Home');
  };
}

export default Navigation;
