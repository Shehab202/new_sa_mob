import React, {Component} from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import {
  View,
  Text,
  Button,
  Navigation,
  Image,
  Icon,
  Picker,
  Input,
  Form,
  responsiveWidth,
  showSuccess,
  showError,
  ScrollView,
} from '../../ui';
import {connect} from 'react-redux';
import colors from '../../ui/defaults/colors';
import AddAddress from '../../screens/AddAddress/AddAddress';
import {API_ENDPOINT} from '../../configs';
import {TouchableOpacity, Platform} from 'react-native';
import {TouchableWithoutFeedback} from 'react-native';
import {View as NView} from 'react-native';
import {validationSchema} from './validationAddress';
import Axios from 'axios';

class ModalAddress extends Component {
  state = {
    province: this.props.country,
    city: this.props.city,
    neighborhood: this.props.city,
    mapPoint: '',
    loading: false,
  };

  onSubmit = (values) => {
    // if (!mapPoint) {
    //   showInfo(I18n.t('The place must be located on the map'));
    //   return;
    // }
    // if (mapPoint) {
    //   values.lat = mapPoint.lat;
    //   values.long = mapPoint.long;
    // }
    // if (!values.details) {
    //   values = { street: values.street, city: values.city, country: values.country, address: values.address };
    // }
    this.setState({loading: true});
    if (values.zipCode === '') {
      delete values.zipCode;
    }
    if (values.addressLine_2 === '') {
      delete values.addressLine_2;
    }
    Axios.post(`${API_ENDPOINT}/address`, values, {
      headers: {
        Authorization: `Bearer ${this.props.visitorToken}`,
      },
    })
      .then((res) => {
        this.setState({loading: false});
        // props.refreshList(['addrList']);
        // Navigation.pop();
        this.props.changeState(false);
        this.props.onDone(res.data);
        showSuccess(I18n.t('Done add address successfully'));
      })
      .catch((error) => {
        this.setState({loading: false});
        if (!error.response) {
          showError(I18n.t('ui-networkConnectionError'));
          return;
        } else if (Array.isArray(error.response.data.errors)) {
          showError(error.response.data.errors[0].msg);
        } else {
          showError(error.response.data.errors);
        }
      });
  };

  renderForm = ({injectFormProps, handleSubmit, errors, setFieldValue}) => (
    <View stretch center  ph={5} mt={10} touchableOpacity height={80}>
      <ScrollView
        contentContainerStyle={{alignItems: 'center'}}
        width={78}
        height={80}
        ph={5}
        stretch
        center
        // style={{
        //   : responsiveWidth(80),
        //   paddingHorizontal: responsiveWidth(5),
        // }}
        >
        <Input
          {...injectFormProps('firstName')}
          backgroundColor={colors.bg}
          placeholder={'First Name*'}
          style={{
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }}
        />
        <Input
          {...injectFormProps('lastName')}
          backgroundColor={colors.bg}
          placeholder={'Last Name*'}
          style={{
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }}
        />
        <Input
          {...injectFormProps('phone')}
          backgroundColor={colors.bg}
          placeholder={'Contact Number*'}
          phone
          style={{
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }}
        />
        <Input
          {...injectFormProps('addressLine_1')}
          backgroundColor={colors.bg}
          placeholder={'Address Line 1*'}
          translateNumbers={false}
          style={{
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }}
        />
        <Input
          {...injectFormProps('addressLine_2')}
          backgroundColor={colors.bg}
          translateNumbers={false}
          placeholder={'Address Line 2'}
          style={{
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }}
        />

        <Picker
          setInitialValueAfterFetch={this.state.province.id}
          backgroundColor={colors.bg}
          stretch
          flex
          //bw={0}
          //bc="#858F96"
          ph={5}
          size={7}
          placeholder={'Choose Country'}
          color="secondary"
          farArrow
          // backgroundColor="primary"
          mv={5}
          onChange={(value) => {
            setFieldValue('country', value.id);
            // if (this.state.province.id !== value.id) {
            //   this.setState({
            //     province: value, neighborhood: {}
            //   })
            //   setFieldValue('city', '');
            // }
          }}
          error={errors.country}
          showSearchFilter
          isObject
          apiRequest={{
            url: `${API_ENDPOINT}/country`,
            params: {},
            responseResolver: (response) => {
              return {
                data: response.data.data,
              };
            },
            transformData: (item) => ({
              label: item.name,
              value: item,
            }),
          }}
          style={{
            flexDirection: 'row',
          }}
        />

        <Input
          {...injectFormProps('state')}
          backgroundColor={colors.bg}
          placeholder={'State*'}
          style={{
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }}
        />
        <Input
          {...injectFormProps('city')}
          backgroundColor={colors.bg}
          placeholder={'City*'}
          style={{
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }}
        />
        <Input
          {...injectFormProps('zipCode')}
          backgroundColor={colors.bg}
          placeholder={'Zip / Postal Code'}
          style={{
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }}
        />

        <Button
          backgroundColor="secondary"
          mt={8}
          title={'Save'}
          ph={5}
          size={9}
          bold
          elevation={5}
          stretch
          touchableOpacity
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
          style={{alignSelf: 'center'}}
          width={90}
          backgroundColor="transparent">
            <View
              stretch
              backgroundColor="white"
              center
              mt={2}
              // p={10}
              pv={10}
              width={90}>
              <Icon
                type={'AntDesign'}
                name={'close'}
                pt={Platform.OS === 'ios' ? 3 : undefined}
                size={7}
                circleRadius={8}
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
              <Form
                schema={{
                  firstName: '',
                  lastName: '',
                  phone: '',
                  state: '',
                  addressLine_1: '',
                  addressLine_2: '',
                  zipCode: '',
                  state: '',
                  country: '',
                  city: '',
                }}
                onSubmit={this.onSubmit}
                render={this.renderForm}
                validationSchema={validationSchema}
              />
            </View>
        </View>
      </Modal>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    rtl: state.lang.rtl,
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
    visitorToken: state.auth.visitorToken,
  };
};

export default connect(mapStateToProps, {})(ModalAddress);
