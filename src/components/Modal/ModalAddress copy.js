import React, { Component } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Navigation, Image, Icon, Picker, Input, Form, responsiveWidth } from '../../ui';
import { connect } from 'react-redux';
import colors from '../../ui/defaults/colors';
import AddAddress from '../../screens/AddAddress/AddAddress';
import { validationSchema } from '../../screens/AddAddress/validation';
import { API_ENDPOINT } from '../../configs';
import { TouchableOpacity, Platform } from 'react-native';
import { TouchableWithoutFeedback } from 'react-native';
import { ScrollView, View as NView } from 'react-native';

class ModalAddress extends Component {

  state = {
    province: this.props.country,
    city: this.props.city,
    neighborhood: this.props.city,
    mapPoint: '',
    loading: false
  };
  onSubmit = values => {
    // if (!mapPoint) {
    //   showInfo(I18n.t('The place must be located on the map'));
    //   return;
    // }
    if (mapPoint) {
      values.lat = mapPoint.lat;
      values.long = mapPoint.long;
    }
    if (!values.details) {
      values = { street: values.street, city: values.city, country: values.country, address: values.address };
    }
    this.setState({ loading: true })
    axios
      .post(`${API_ENDPOINT}/address`, values)
      .then(res => {
        this.setState({ loading: false })
        props.refreshList(['addrList']);
        Navigation.pop();
        showSuccess(I18n.t('Done add address successfully'));
      })
      .catch(error => {
        this.setState({ loading: false })
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        }
        else if (Array.isArray(error.response.data.errors)) {
          showError(error.response.data.errors[0].msg);
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  renderForm = ({ injectFormProps, handleSubmit, errors, setFieldValue }) => (
    <View stretch ph={1} mt={10} mh={5} touchableOpacity>
      <ScrollView style={{ backgroundColor: 'red', width: responsiveWidth(80) }}>
        <View mb={10} btw={1} bc="#DCDCDC" mh={10} stretch />
        <Input
          {...injectFormProps('address')}
          backgroundColor="white"
          placeholder={I18n.t('First Name')}
        />
        <Input
          {...injectFormProps('address')}
          backgroundColor="white"
          placeholder={I18n.t('Last Name')}
        />
        <Input
          {...injectFormProps('phone')}
          backgroundColor="white"
          placeholder={I18n.t('Contact Number')}
          phone
        />
        <Input
          {...injectFormProps('address')}
          backgroundColor="white"
          placeholder={I18n.t('Address Line 1')}
        />
        <Input
          {...injectFormProps('address')}
          backgroundColor="white"
          placeholder={I18n.t('Address Line 2')}
        />

        <Picker
          setInitialValueAfterFetch={this.state.province.id}
          backgroundColor="white"
          stretch
          flex
          //bw={0}
          //bc="#858F96"
          ph={5}
          borderRadius={15}
          size={7}
          placeholder={I18n.t('Choose the area')}
          color="secondary"
          farArrow
          // backgroundColor="primary"
          mv={5}
          onChange={value => {
            setFieldValue('country', value.id);
            if (this.state.province.id !== value.id) {
              this.setState({
                province: value, neighborhood: {}
              })
              setFieldValue('city', '');
            }
          }}
          error={errors.country}
          showSearchFilter
          isObject
          apiRequest={{
            url: `${API_ENDPOINT}/country`,
            params: {},
            responseResolver: response => {
              return {
                data: response.data.data,
              };
            },
            transformData: item => ({
              label: item.name,
              value: item,
            }),
          }}
        />
        <Picker
          setInitialValueAfterFetch={this.state.neighborhood.id}
          stretch
          flex
          backgroundColor="white"
          //bw={0}
          //bc="#858F96"
          ph={5}
          borderRadius={15}
          size={7}
          placeholder={I18n.t('choose the emirate')}
          color="secondary"
          farArrow
          // backgroundColor="primary"
          mv={5}
          error={errors.city}
          onChange={value => {
            setFieldValue('city', value.id);
            if (this.state.neighborhood.id !== value.id) {
              this.setState({ neighborhood: value })
            }
          }}
          showSearchFilter
          isObject
          apiRequest={{
            url: `${API_ENDPOINT}/city?all=true`,
            params: { country: this.state.province.id },
            responseResolver: response => {
              return {
                data: response.data.data,
              };
            },
            transformData: item => ({
              label: item.name,
              value: item,
            }),
          }}
        />
        <Input
          {...injectFormProps('street')}
          backgroundColor="white"
          placeholder={I18n.t('zip')}
        />
        {/* <TextArea
        {...injectFormProps('details')}
        pl={8}
        mt={5}
        backgroundColor="white"
        placeholder={I18n.t('Additional address information')}
        placeholderColor={'gray'}
        // onChangeText={text => {
        //   setFieldValue('details', text);
        // }}
        borderRadius={15}
        bw={0}
        bc={errors.details ? 'red' : '#858F96'}
        size={7}
        noValidation
      />
      {errors.details ? <InputError error={errors.details} size={5} /> : null} */}

        <Button
          backgroundColor="secondary"
          mt={8}
          title={I18n.t('save')}
          ph={5}
          size={9}
          bold
          elevation={5}
          stretch touchableOpacity
          onPress={this.state.loading ? null : handleSubmit}
          processing={this.state.loading}
          center
        />
      </ScrollView>
    </View>
  );

  render() {
    return (
      <Modal
        isVisible={this.props.visible}
        transparent
        propagateSwipe={true}
        onRequestClose={() => {
          this.props.changeState(false);
        }}
        useNativeDriver
        onBackdropPress={() => this.props.changeState(false)}
        onBackButtonPress={() => this.props.changeState(false)}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <View
          stretch
          center
          style={{ alignSelf: 'center' }}
          width={90}
          backgroundColor="transparent">
          <View
            stretch
            backgroundColor="white"
            center
            mt={2} p={10}
            width={90}>
            <Icon
              type={'AntDesign'}
              name={'close'}
              size={7}
              circleRadius={8}
              pt={Platform.OS==='ios'?3:undefined}
              backgroundColor="#DCDCDC"
              m={7}
              style={{
                position: 'absolute',
                top: 0,
                left: this.props.rtl ? 0 : undefined,
                right: !this.props.rtl ? 0 : undefined,
              }}
              onPress={() => {
                this.props.changeState(false);
              }}
            />
            <Text bold >{I18n.t('Continuing as')}</Text>
            {/* <ScrollView
              style={{
                flex: 1,
                alignSelf: 'stretch',
                height: 25,
              }}
            > */}
            <Form
              schema={{
                address: '',
                street: '',
                details: '',
                country: '',
                city: '',
              }}
              onSubmit={this.onSubmit}
              render={this.renderForm}
              validationSchema={validationSchema}
            />
            {/* </ScrollView> */}
          </View>
        </View>
      </Modal>
    );
  }
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
  };
};

export default connect(
  mapStateToProps,
  {},
)(ModalAddress);
