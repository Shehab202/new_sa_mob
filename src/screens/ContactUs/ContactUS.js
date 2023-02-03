import React, { useState } from 'react';
import { View, Image, ScrollView, Text, Icon, Wrapper, Form, Input, TextArea, Button, showInfo, showSuccess, showError, Navigation } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';
import Communications from 'react-native-communications';
import { Linking } from 'react-native';
import { validationSchema } from './validation';
import axios from 'axios';
import { API_ENDPOINT } from '../../configs';

const ContactUs = (props) => {
  const { company, user } = props;
  const [listOpened, setListOpened] = useState(false);
  const [types, setTypes] = useState([
    { name: I18n.t('ENQUIRY'), id: 'ENQUIRY' },
    { name: I18n.t('COMPLAINT'), id: 'COMPLAINT' },
    { name: I18n.t('SUGGESTION'), id: 'SUGGESTION' },
    { name: I18n.t('OTHER'), id: 'OTHER' },
  ]);
  const [type, setType] = useState();
  const [loading, setLoading] = useState(false);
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

  const renderOptions = () => {
    let _types = types.map((item, index) => {
      return (
        <View stretch>
          {index === 0 ? null : <View stretch mh={5} borderBottomColor="#F8F8F8" borderBottomWidth={1} />}
          <View key={item.id} stretch center mv={3} onPress={() => {
            setType(item.id);
            setListOpened(false);
          }}>
            <Text bold size={6.5} mt={-2}>{item.name}</Text>
          </View>
        </View>
      );
    });

    return <View stretch center>
      <View stretch center mv={1} onPress={() => {
        setListOpened(false);
      }}>
        <Text size={6.5} color="secondaryText" mt={-2}>{I18n.t('chooseS')}</Text>
      </View>
      {_types}
    </View>;
  }

  const onSubmit = (values) => {
    if (!type) {
      showInfo(I18n.t('subjectRequired'));
      return;
    }

    setLoading(true);
    let _values = values;
    _values.type = type;

    axios.post(props.token ? `${API_ENDPOINT}/contactUs` : `${API_ENDPOINT}/contactUs/withoutToken`, _values).then(res => {
      setLoading(false);
      showSuccess(I18n.t('senTComplaintSuccess'));
      Navigation.pop();
    }).catch(error => {
      setLoading(false);
      console.log("ERROR::::: ", error);
      if (!error.response) {
        showError(I18n.t('ui-networkConnectionError'));
        return;
      } else if (error.response.status === 422) {
        showError(error.response.data.errors[0].msg);
      } else {
        showError(error.response.data.errors);
      }
    })
  }

  const renderForm = ({ injectFormProps, handleSubmit, errors, setFieldValue }) => (
    <View stretch>
      <Input {...injectFormProps('name')} backgroundColor="white" paddingVertical={0} pv={0} placeholder={I18n.t('name')} height={6} borderRadius={8} size={6.5} marginBottom={1} />
      <Input {...injectFormProps('phone')} backgroundColor="white" paddingVertical={0} pv={0} placeholder={I18n.t('mobile')} phone height={6} borderRadius={8} size={6.5} marginBottom={1} />
      <Input {...injectFormProps('email')} backgroundColor="white" paddingVertical={0} pv={0} placeholder={I18n.t('E-mail')} email height={6} borderRadius={8} size={6.5} marginBottom={1} />

      <View stretch row mv={6}>
        <View pv={1.5} backgroundColor='secondary' borderTopLeftRadius={20} borderBottomLeftRadius={20} ph={10} style={{ alignSelf: 'flex-start', alignItems: 'center', justifyContent: 'center' }}>
          <Text color="black" size={6.5} bold mt={-2}>{I18n.t('choose')}</Text>
        </View>
        <View flex stretch backgroundColor='white' borderTopRightRadius={20} borderBottomRightRadius={20} centerY onPress={() => {
          setListOpened(true);
        }}>
          {!listOpened ? <View stretch center>
            <Text size={6.5} color={type ? "primaryText" : "secondaryText"} mt={-2}>{type ? I18n.t(`${type}`) : I18n.t('chooseS')}</Text>
          </View> : renderOptions()}
        </View>
      </View>

      <TextArea {...injectFormProps('notes')} backgroundColor="white" borderRadius={8} height={12} paddingVertical={0} pv={0} placeholder={I18n.t('subjectText')} size={6.5} bw={0} />

      <Button title={I18n.t('Send')} stretch mt={6} onPress={handleSubmit} processing={loading} />
    </View>
  )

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
          <Text bold size={7}>{I18n.t('through')}</Text>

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

          <View stretch center mh={10} mv={8}>
            <Text bold>{I18n.t('toSendAMessage')}</Text>

            <Form
              schema={{
                name: user && user.name ? user.name : '',
                phone: user && user.phone ? `${user.phone}` : '',
                email: user && user.email ? user.email : '',
                notes: '',
              }}
              onSubmit={onSubmit}
              render={renderForm}
              validationSchema={validationSchema}
            />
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
    user: state.auth.user,
    token: state.auth.token,
  };
};

export default connect(mapStateToProps, {})(ContactUs);
