/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
  View,
  Wrapper,
  Button,
  Picker,
  ScrollView,
  Form,
  Icon,
  Navigation,
  Text,
  Input,
  TextArea,
  InputError,
  showError,
  showSuccess,
} from '../../ui';
import { connect, useSelector } from 'react-redux';
import I18n from 'react-native-i18n';
import { validationSchema } from './validation';
import Header from '../../components/Header';
import { API_ENDPOINT } from '../../configs';
import axios from 'axios';
import { refreshList } from '../../actions/list';

function EditAddress(props) {
  const data = props.data;
  const [province, setProvince] = useState(props.data.country.id);
  // const [city, setCity] = useState(props.data.city);
  // const [neighborhood, setNeighborhood] = useState(props.data.city);
  const [mapPoint, setMapPoint] = useState(
    data.lat ? { lat: data.lat, long: data.long } : '',
  );
  const [loading, setLoading] = useState(false);
  const lang = useSelector(state => state.lang.lang);

  useEffect(() => { }, []);

  let onSubmit = values => {
    // if (!mapPoint) {
    //   showInfo(I18n.t('The place must be located on the map'));
    //   return;
    // }
    if (mapPoint) {
      values.lat = mapPoint.lat;
      values.long = mapPoint.long;
    }
    // if (!values.details) {
    //   values = { street: values.street, city: values.city, country: values.country, address: values.address };
    // }
    if (values.zipCode === '') {
      delete values.zipCode
    }
    if (values.addressLine_2 === '') {
      delete values.addressLine_2
    }
    setLoading(true);
    axios
      .put(`${API_ENDPOINT}/address/${data.id}`, values)
      .then(res => {
        setLoading(false);
        props.onDone(res.data);
        Navigation.pop();
        showSuccess(I18n.t('Done edit address successfully'));
      })
      .catch(error => {
        setLoading(false);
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

  let renderForm = ({ injectFormProps, handleSubmit, errors, setFieldValue }) => (
    <View stretch ph={1} mt={10} mh={5}>
      <View mb={10} btw={1} bc="#DCDCDC" mh={10} stretch />
      <Input
        {...injectFormProps('firstName')}
        backgroundColor="white"
        placeholder={'First Name*'}
        style={
          {
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }
        }
      />
      <Input
        {...injectFormProps('lastName')}
        backgroundColor="white"
        placeholder={'Last Name*'}
        style={
          {
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }
        } />
      <Input
        {...injectFormProps('phone')}
        backgroundColor="white"
        placeholder={'Contact Number'}
        phone
        style={
          {
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }
        }
      />
      <Input
        {...injectFormProps('addressLine_1')}
        translateNumbers={false}
        backgroundColor="white"
        placeholder={'Address Line 1*'}
        style={
          {
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }
        }
      />
      <Input
        {...injectFormProps('addressLine_2')}
        backgroundColor="white"
        translateNumbers={false}
        placeholder={'Address Line 2'}
        style={
          {
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }
        }
      />

      <Picker
        setInitialValueAfterFetch={province}
        backgroundColor="white"
        stretch
        flex
        //bw={0}
        //bc="#858F96"
        rtl={false}
        ph={5}
        size={7}
        placeholder={'Choose Country'}
        color="secondary"
        farArrow
        // backgroundColor="primary"
        mv={5}
        onChange={value => {
          setFieldValue('country', value.id);
          // if (province.id !== value.id) {
          //   setFieldValue('city', '');
          //   setProvince(value);
          //   setNeighborhood({});
          // }
        }}
        error={errors.country}
        showSearchFilter
        isObject
        apiRequest={{
          url: `${API_ENDPOINT}/country`,
          headers: {
            'Accept-Language': lang,
          },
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
      <Input
        {...injectFormProps('state')}
        backgroundColor="white"
        placeholder={'State*'}
        style={
          {
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }
        } />
      <Input
        {...injectFormProps('city')}
        placeholder={'City*'}
        style={
          {
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }
        }
      />
      <Input
        {...injectFormProps('zipCode')}
        backgroundColor="white"
        placeholder={'Zip / Postal Code'}
        style={
          {
            textAlignVertical: 'center',
            writingDirection: 'ltr',
            textAlign: 'left',
          }
        } phone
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
        stretch
        onPress={loading ? null : handleSubmit}
        processing={loading}
        center
      />
    </View>
  );

  return (
    <Wrapper loading={loading}>
      <View flex stretch backgroundColor="bg" center spaceBetween>
        <Header backgroundColor="white" title={I18n.t('Edit address')} />
        <ScrollView flex stretch pb={10}>
          <View stretch center>
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
              }}
              width={100}>
              <View flex={0.5} backgroundColor="white" stretch />
              <View flex={0.5} backgroundColor="bg" stretch />
            </View>
            <View
              mh={8}
              bw={4}
              bc="white"
              elevation={5}
              backgroundColor="secondary"
              center
              p={5}
              borderRadius={15}
              stretch
              mv={5}
              onPress={() => {
                Navigation.push({
                  name: 'MapLocation',
                  passProps: {
                    point: mapPoint,
                    onDone: point => {
                      setMapPoint(point);
                    },
                  },
                });
              }}>
              <View row center>
                <Icon name="location" type="Entypo" color="white" size={12} />
                <Text color="white" ml={3}>
                  {I18n.t('Address on the map')}
                </Text>
              </View>
            </View>
          </View>
          <Form
            schema={{
              firstName: data.firstName ? data.firstName : '',
              lastName: data.lastName ? data.lastName : '',
              phone: data.phone ? data.phone : '',
              state: data.state ? data.state : '',
              addressLine_1: data.addressLine_1 ? data.addressLine_1 : '',
              addressLine_2: data.addressLine_2 ? data.addressLine_2 : '',
              zipCode: data.zipCode ? data.zipCode : '',
              country: data.country ? data.country.name : '',
              city: data.city ? data.city : '',
            }}
            onSubmit={onSubmit}
            render={renderForm}
            validationSchema={validationSchema}
          />
        </ScrollView>
      </View>
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
  };
};

export default connect(
  mapStateToProps,
  { refreshList },
)(EditAddress);
