import React from 'react';
import {View, Image, ScrollView, Text, Icon, Wrapper} from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import {connect} from 'react-redux';
import Communications from 'react-native-communications';
import {Linking} from 'react-native';

const ContactUs = (props) => {
  const {company} = props;
  console.log(company.socialLinks);
  const renderItem = (iconName, IconType, phone, onPress) => {
    return (
      <View flex stretch row spaceBetween pv={2}>
        <View backgroundColor="#6ED27C" p={5} width={15} center>
          <Icon
            name={iconName}
            type={IconType}
            color="white"
            size={12}
            onPress={() => {
              onPress();
            }}
          />
        </View>
        <View
          stretch
          flex
          ml={5}
          p={5}
          backgroundColor="white"
          // onPress={() => {
          //   onPress();
          // }}
        >
          <Text size={8}>{phone}</Text>
        </View>
      </View>
    );
  };
  return (
   
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header backgroundColor="white" title={I18n.t('contactUs')} />
        <ScrollView flex stretch center>
          <View flex center stretch ph={5}>
            <Image
              source={require('../../assets/images/logo.png')}
              width={80}
              height={15}
              resizeMode={'contain'}
              mv={10}
            />
            <Text bold size={8} mb={50}>
              {I18n.t('contactUsBy')}
            </Text>
            {/* <View height={0.15} mb={30} mv={10} backgroundColor={colors.grey} stretch /> */}
            {/* {company.phone
            ? renderItem('mobile-alt', 'FontAwesome5', company.phone, () => {
              Communications.phonecall(company.phone, true);
            })
            : null} */}
            {/* landlinePhone */}
            {company.phone
              ? renderItem(
                  'phone-outline',
                  'MaterialCommunityIcons',
                  company.landlinePhone,
                  () => {
                    Communications.phonecall(company.landlinePhone, true);
                  },
                )
              : null}
            {company.whatsappNumber
              ? renderItem(
                  'logo-whatsapp',
                  'Ionicons',
                  company.whatsappNumber,
                  () => {
                    let url =
                      'whatsapp://send?text=' +
                      '' +
                      '&phone=' +
                      company.whatsappNumber;
                    Linking.openURL(url)
                      .then(() => {})
                      .catch(() => {});
                  },
                )
              : null}
          </View>
          <View
            height={0.15}
            mh={20}
            mv={10}
            backgroundColor={colors.grey}
            stretch
          />
          <Text bold>{I18n.t('through')}</Text>

          <View flex stretch row mt={5} center pv={2} ph={10}>
            {company.socialLinks.map((item) => {
              if (item.key === 'SNAPCHAT') {
                return (
                  // <View width={15}
                  //   height={8.5} backgroundColor={'#EDD20C'} center
                  //   mh={4}
                  //   onPress={() => {
                  //     Linking.openURL(item.value)
                  //       .then(() => { })
                  //       .catch(() => { });
                  //   }}
                  // >
                  //   <Icon name='snapchat-ghost' type='FontAwesome' size={16} color={colors.white} />
                  // </View>
                  <Image
                    source={require('../../assets/images/snap.png')}
                    width={14.9}
                    height={9.5}
                    mh={4}
                    resizeMode="contain"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => {})
                        .catch(() => {});
                    }}
                  />
                );
              } else if (item.key === 'WEB') {
                return (
                  <Image
                    source={require('../../assets/images/web.png')}
                    width={13}
                    height={9.5}
                    mh={4}
                    resizeMode="contain"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => {})
                        .catch(() => {});
                    }}
                  />
                );
              } else if (item.key === 'INSTAGRAM') {
                return (
                  <Image
                    source={require('../../assets/images/inst.png')}
                    width={14.5}
                    height={9.5}
                    mh={4}
                    resizeMode="contain"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => {})
                        .catch(() => {});
                    }}
                  />
                );
              } else if (item.key === 'FACEBOOK') {
                return (
                  <Image
                    source={require('../../assets/images/face.png')}
                    width={14.3}
                    height={9.5}
                    mh={4}
                    resizeMode="contain"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => {})
                        .catch(() => {});
                    }}
                  />
                );
              } else if (item.key === 'TWITTER') {
                return (
                  <Image
                    source={require('../../assets/images/twit.png')}
                    width={13}
                    height={9.5}
                    mh={4}
                    resizeMode="contain"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => {})
                        .catch(() => {});
                    }}
                  />
                );
              } else if (item.key === 'GMAIL') {
                return (
                  <Image
                    source={require('../../assets/images/g.png')}
                    width={13}
                    height={9.5}
                    mh={4}
                    resizeMode="contain"
                    onPress={() => {
                      Communications.email([item.value], null, null, null, '');
                    }}
                  />
                );
              }
            })}
          </View>
        </ScrollView>
      </View>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    company: state.company.company,
    rtl: state.lang.rtl,
  };
};

export default connect(mapStateToProps, {})(ContactUs);
