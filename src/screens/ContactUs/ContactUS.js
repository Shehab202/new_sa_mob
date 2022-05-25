import React from 'react';
import { View, Image, ScrollView, Text, Icon, Wrapper } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';
import Communications from 'react-native-communications';
import { Linking } from 'react-native';

const ContactUs = (props) => {
  const { company } = props;
  console.log(company);
  const renderItem = (iconName, IconType, phone, onPress, _default = false) => {
    return (
      <View flex stretch row spaceBetween pv={2} mh={5}>
        <View backgroundColor="secondary" p={2} equalSize={11} borderRadius={5} center>
          {_default ? <View row center stretch onPress={() => {
            onPress();
          }}>
            <Icon name="whatsapp" type="FontAwesome" color="white" size={6.5} />
            <View mh={1} />
            <Icon name="mobile-phone" type="FontAwesome" color="white" size={10} />
          </View> : <Icon
            name={iconName}
            type={IconType}
            color="white"
            size={10}
            onPress={() => {
              onPress();
            }}
          />}
        </View>
        <View
          stretch
          flex
          ml={4}
          ph={5}
          backgroundColor="white"
          borderRadius={4}
          centerY
        // onPress={() => {
        //   onPress();
        // }}
        >
          <Text size={6.5} mt={-2} color="primaryText">{phone}</Text>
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
              equalSize={30}
              resizeMode={'contain'}
              mv={10}
            />

            <View
              mh={25}
              mb={4}
              bw={1}
              bc={'#E2E2E2'}
              stretch
            />

            <Text bold size={7} mb={4}>
              {I18n.t('contactUsBy')}
            </Text>
            {/* <View height={0.15} mb={30} mv={10} backgroundColor={colors.grey} stretch /> */}
            {/* {company.phone
            ? renderItem('mobile-alt', 'FontAwesome5', company.phone, () => {
              Communications.phonecall(company.phone, true);
            })
            : null} */}
            {/* landlinePhone */}
            {company.phones.map((item) => (
              renderItem(
                'phone-outline',
                'MaterialCommunityIcons',
                item,
                () => {
                  let url =
                    'whatsapp://send?text=' +
                    '' +
                    '&phone=' +
                    item;
                  Linking.openURL(url)
                    .then(() => { })
                    .catch((error) => {
                      // console.log("ERROR:::: ", error);
                      Communications.phonecall(item, true);
                    });
                },
                true
              )
            ))}
            {company.landlinePhone
              ? renderItem(
                'phone-classic',
                'MaterialCommunityIcons',
                company.landlinePhone,
                () => {
                  Communications.phonecall(company.landlinePhone, true);
                },
              )
              : null}

            {company.email
              ? renderItem(
                'email',
                'Entypo',
                company.email,
                () => {
                  // Communications.email(['ahmad@gmail.com'], null, null, null, null);
                  let url = `mailto:${company.email}`;
                  Linking.openURL(url)
                    .then(() => { })
                    .catch((error) => {
                      // console.log("ERROR:::: ", error);
                      // Communications.phonecall(item, true);
                    });
                },
              )
              : null}
          </View>
          <View
            mh={25}
            mb={2}
            mt={5}
            bw={1}
            bc={'#E2E2E2'}
            stretch
          />
          <Text bold color="priamryText" size={7}>{I18n.t('through')}</Text>

          <View flex stretch row mt={5} center pv={2} ph={10}>
            {company.socialLinks.map((item) => {
              if (item.key === 'SNAPCHAT') {
                return (

                  <Image
                    source={require('../../assets/images/snap.png')}
                    equalSize={9}
                    borderRadius={8}
                    elevation={1}
                    mh={3}
                    resizeMode="stretch"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => { })
                        .catch(() => { });
                    }}
                  />
                );
              } else if (item.key === 'WEBSITE') {
                return (
                  <Image
                    source={require('../../assets/images/web.png')}
                    equalSize={9}
                    borderRadius={8}
                    elevation={1}
                    mh={3}
                    resizeMode="stretch"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => { })
                        .catch(() => { });
                    }}
                  />
                );
              } else if (item.key === 'INSTAGRAM') {
                return (
                  <Image
                    source={require('../../assets/images/inst.png')}
                    equalSize={9}
                    borderRadius={8}
                    elevation={1}
                    mh={3}
                    resizeMode="stretch"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => { })
                        .catch(() => { });
                    }}
                  />
                );
              } else if (item.key === 'FACEBOOK') {
                return (
                  <Image
                    source={require('../../assets/images/face.png')}
                    equalSize={9}
                    borderRadius={8}
                    elevation={1}
                    mh={3}
                    resizeMode="stretch"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => { })
                        .catch(() => { });
                    }}
                  />
                );
              } else if (item.key === 'TWITTER') {
                return (
                  <Image
                    source={require('../../assets/images/twit.png')}
                    equalSize={9}
                    borderRadius={8}
                    elevation={1}
                    mh={3}
                    resizeMode="stretch"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => { })
                        .catch(() => { });
                    }}
                  />
                );
              } else if (item.key === 'YOUTUBE') {
                return (
                  <Image
                    source={require('../../assets/images/youtube.png')}
                    equalSize={9}
                    borderRadius={8}
                    elevation={1}
                    mh={3}
                    resizeMode="stretch"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => { })
                        .catch(() => { });
                    }}
                  />
                );
              }
              else if (item.key === 'TIKTOK') {
                return (
                  <Image
                    source={require('../../assets/images/tiktok.png')}
                    equalSize={9}
                    borderRadius={8}
                    elevation={1}
                    mh={3}
                    resizeMode="stretch"
                    onPress={() => {
                      Linking.openURL(item.value)
                        .then(() => { })
                        .catch(() => { });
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
