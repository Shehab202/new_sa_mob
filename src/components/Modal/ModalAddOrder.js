/* eslint-disable react-native/no-inline-styles */
import React, { Component, useEffect, useState } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Image, Icon, showError, List, responsiveHeight, TextArea, ScrollView } from '../../ui';
import { connect } from 'react-redux';
import { PERMISSIONS, RESULTS, request } from 'react-native-permissions';
import { Platform, Linking } from 'react-native';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import colors from '../../ui/defaults/colors';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const Row = (props) => {
  const { data, choice, setChoice } = props;
  const [active, setActive] = useState(choice.id === (data.id ? data.id : data._id));

  useEffect(() => {
    setActive(choice.id === (data.id ? data.id : data._id));
  }, [choice]);

  return (
    <View stretch pv={2} ph={4} mb={4} row spaceBetween touchableOpacity borderColor='#D9D9D9' bw={1} onPress={() => {
      setActive(true);
      setChoice(data);
    }}>
      <View flex stretch ph={2}>
        <Text color={active ? 'thirdly' : 'primaryText'} mt={-2} size={6} bold>{data.name}</Text>
      </View>
      <Icon name={active ? "radio-button-checked" : "radio-button-off"} type="MaterialIcons" color={active ? "thirdly" : "secondaryText"} size={10} />
    </View>
  );
}

class ModalAddOrder extends Component {
  state = { images: [], loading: false, choice: '', text: '', error: false };

  choicePicker = func => {
    let permission =
      Platform.OS === 'ios'
        ? func === 'launchImageLibrary'
          ? PERMISSIONS.IOS.PHOTO_LIBRARY
          : PERMISSIONS.IOS.CAMERA
        : PERMISSIONS.ANDROID.CAMERA;
    // Platform.OS === 'android' ? this.props.onClose() : null;
    func === 'launchCamera'
      ? launchCamera(
        this.props.normalQuality
          ? {}
          : {
            mediaType: 'photo',
            quality: 0.6,
            maxWidth: 1024,
            maxHeight: 1024,
          },
        response1 => {
          // Platform.OS === 'ios' ? this.props.onClose() : null;
          if (!response1.didCancel) {
            this.setState({
              images: [...this.state.images, {
                uri: response1.assets[0].uri,
                type: response1.assets[0].type
                  ? response1.assets[0].type
                  : 'image/png',
                name: 'fileName',
              }],
            });
          } else if (response1.didCancel) {
          } else {
            // if (this.props.onFailure)
            //this.props.onFailure(response, this.props.name);
          }
        },
      )
      : launchImageLibrary(
        this.props.normalQuality
          ? {}
          : {
            mediaType: 'photo',
            quality: 0.6,
            maxWidth: 1024,
            maxHeight: 1024,
          },
        response1 => {
          // Platform.OS === 'ios' ? this.props.onClose() : null;
          if (!response1.didCancel) {
            this.setState({
              images: [...this.state.images, {
                uri: response1.assets[0].uri,
                type: response1.assets[0].type
                  ? response1.assets[0].type
                  : 'image/png',
                name: 'fileName',
              }],
            });
          } else if (response1.didCancel) {
          } else {
            // if (this.props.onFailure)
            //this.props.onFailure(response, this.props.name);
          }
        },
      );
  };

  onSubmit = () => {
    if (!this.state.choice) {
      showError(I18n.t('choiceRequired'));
      return;
    }
    if (this.state.text === '') {
      this.setState({ error: true });
      return;
    }
    let formData = new FormData();
    this.state.images.map((item, index) => {
      formData.append('images', item);
    })
    formData.append('type', this.state.choice.id);
    formData.append('details', this.state.text);
    if (this.props.token) {
      formData.append('user', this.props.user.id);
    }
    console.log("FORMDATA:::: ", formData);
    this.setState({ loading: true });
    axios
      .post(`${API_ENDPOINT}/carOrderRequest`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Accept: 'multipart/form-data',
        },
      })
      .then(res => {
        // console.log("RES:::: ", res.data);
        this.props.changeState(false);
        this.setState({ loading: false, text: '', images: [], choice: '' });
        this.props.onDone();
        // showSuccess(I18n.t('Done send request'));
      })
      .catch(error => {
        this.setState({ loading: false });
        console.log("ERRROOROROR:::: ", error);
        console.log("ERRROOROROR:::: ", error.response);
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (error.response.status === 422) {
          showError(error.response.data.errors[0].msg);
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  render() {
    const { rtl } = this.props;
    return (
      <Modal
        isVisible={this.props.visible}
        transparent
        onRequestClose={() => {
          this.props.changeState(false);
          // this.setState({ image: '' });
        }}
        useNativeDriver
        onBackdropPress={() => {
          this.props.changeState(false);
          // this.setState({ image: '' });
        }}
        onBackButtonPress={() => {
          this.props.changeState(false);
          // this.setState({ image: '' });
        }}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <ScrollView mt={20}>
          <View stretch backgroundColor="white" ph={5} pv={3} center>
            <Icon
              type={'MaterialCommunityIcons'}
              name={'close-thick'}
              size={6.5}
              circleRadius={6}
              color="secondaryText"
              pt={Platform.OS === 'ios' ? 3 : undefined}
              backgroundColor="rgba(114,124,142,0.2)"
              m={4}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
              }}
              onPress={() => {
                this.props.changeState(false);
              }}
            />
            <Text color="primary" bold size={7}>{I18n.t('homeRequest')}</Text>
            <List
              flatlist
              viewStyle={{ maxHeight: responsiveHeight(45) }}
              noFlex
              pt={6}
              rowRenderer={(data, index) => (
                <Row data={data} choice={this.state.choice} setChoice={(c) => {
                  this.setState({ choice: c });
                }} />
              )}
              // apiRequest={{
              //   url: `${API_ENDPOINT}/category`,
              //   params: {
              //     active: true
              //   },
              //   responseResolver: (response) => {
              //     return {
              //       data: response.data.data,
              //       pageCount: response.data.pageCount,
              //     };
              //   },
              //   onError: (error) => {
              //     I18n.t('ui-error-happened');
              //   },
              // }}
              data={[{ id: 'IMPORT', name: I18n.t('carFromOutsideKSA') }, { id: 'BUY', name: I18n.t('carFromInisdeKSA') }, { id: 'SELL', name: I18n.t('carSell') }]}
              noResultsLabel={I18n.t('noCategories')}
            />
            <View stretch pt={5}>
              <View style={{ position: 'absolute', top: 0, left: rtl ? undefined : 12, right: rtl ? 12 : undefined, zIndex: 500 }}>
                <Text bold size={6.5} backgroundColor="white" mt={-2} ph={2}>{I18n.t('details')}</Text>
              </View>
              <TextArea bw={1} borderColor="#D9D9D9" bc="#D9D9D9" borderRadius={0} stretch height={25} backgroundColor="white"
                size={6.5} onChange={(text) => {
                  if (text === '') {
                    this.setState({ error: true });
                  }
                  else {
                    this.setState({ text, error: false });
                  }
                }}
                placeholder={I18n.t('writeDetailsHere')}
                error={this.state.error ? I18n.t('required') : undefined}
              />
              {/* <View style={{ position: 'absolute', bottom: 8, right: rtl ? undefined : 8, left: rtl ? 8 : undefined }} row backgroundColor='white'
              touchableOpacity onPress={() => {

              }}>
              <Text color="thirdly" size={6} mt={-2} ph={2}>{I18n.t('addPhotos')}</Text>
              <Icon name="camera" type="FontAwesome" color="thirdly" size={9} />
            </View> */}
            </View>
            <View stretch mt={5} mb={5}>
              <Text color="primaryText" bold size={6.5}>{`${I18n.t('addPhotos')}:`}</Text>
              <View row center stretch mt={3}>
                <View
                  backgroundColor="#D9D9D9"
                  pv={3}
                  ph={10}
                  center
                  touchableOpacity
                  onPress={() => {
                    this.choicePicker('launchCamera');
                  }}>
                  <Icon
                    name="camera"
                    type="AntDesign"
                    size={10}
                    color={colors.primaryText}
                  />
                  <Text size={6.5} color={colors.primaryText}>
                    {I18n.t('Camera')}
                  </Text>
                </View>
                <View
                  backgroundColor="#D9D9D9"
                  pv={3}
                  ph={10}
                  center
                  ml={5}
                  touchableOpacity
                  onPress={() => {
                    this.choicePicker('launchImageLibrary');
                  }}>
                  <Icon name="photo-video" type="FontAwesome5" color={colors.primaryText} size={10} />
                  <Text size={6.5} color={colors.primaryText}>
                    {I18n.t('Gallary')}
                  </Text>
                </View>
              </View>
            </View>
            <View style={{ flexWrap: 'wrap' }} row stretch mh={5} mb={2}>
              {this.state.images.map((item, index) => (
                <View p={3} center>
                  <View style={{ position: 'absolute', left: rtl ? 0 : undefined, right: rtl ? undefined : 0, top: 0, zIndex: 200 }}
                    center circleRadius={5.5} backgroundColor='thirdly' touchableOpacity onPress={() => {
                      let _images = [...this.state.images];
                      _images.splice(index, 1);
                      this.setState({ images: [..._images] });
                    }}>
                    <Icon name="close" type="AntDesign" color="white" size={6} />
                  </View>
                  <Image source={{ uri: item.uri }} equalSize={16} resizeMode="stretch" />
                </View>
              ))}
            </View>
            <Button
              title={I18n.t('Send')}
              touchableOpacity
              // backgroundColor="secondary"
              // mt={5}
              onPress={
                this.state.loading
                  ? null
                  : () => {
                    this.onSubmit();
                  }
              }
              stretch
              paddingVertical={3}
              // borderRadius={10}
              processing={this.state.loading}
            />
          </View>
        </ScrollView>
      </Modal>
    );
  }
}
const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
    user: state.auth.user,
    token: state.auth.token
  };
};

export default connect(
  mapStateToProps,
  {},
)(ModalAddOrder);
