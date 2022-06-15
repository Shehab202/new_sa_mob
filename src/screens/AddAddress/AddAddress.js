/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useRef, useState } from 'react';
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
  showInfo,
} from '../../ui';
import { connect, useSelector } from 'react-redux';
import I18n from 'react-native-i18n';
import { validationSchema } from './validation';
import Header from '../../components/Header';
import { API_ENDPOINT, GOOGLE_PLACES_APIKEY } from '../../configs';
import axios from 'axios';
import { refreshList } from '../../actions/list';
import colors from '../../ui/defaults/colors';
import { lang } from 'moment';
import MapView, { Marker } from 'react-native-maps';
import { StyleSheet, Linking, Platform } from 'react-native';
import { PERMISSIONS, request } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import CountryPicker from 'react-native-country-picker-modal';

function AddAddress(props) {
  const { rtl, user, edit, data } = props;
  const [country, setCountry] = useState(edit ? data.city.country ? data.city.country : {} : {});
  const [city, setCity] = useState(edit ? data.city : {});
  const [mapPoint, setMapPoint] = useState('');
  const [loading, setLoading] = useState(false);
  const [lat, setLat] = useState(edit ? data.lat : null);
  const [long, setLong] = useState(edit ? data.long : null);
  const lang = useSelector(state => state.lang.lang);
  const [countryCode, setCountryCode] = useState('966');
  const [countryKey, setCountryKey] = useState('SA');
  const [countryModalVisible, setCountryModalVisible] = useState(false);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!edit) {
      _requestPermission();
    }
  }, []);

  const _requestPermission = () => {
    let permission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION;
    request(permission).then(result => {
      if (result === 'granted') {
        getLatLng();
      } else {
        Platform.OS === 'ios'
          ? Linking.openURL('app-settings://Photos')
          : _requestPermission();
      }
    });
  }

  const getLatLng = () => {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;

        setLat(latitude);
        setLong(longitude);

        if (mapRef.current) {
          mapRef.current.animateToRegion({
            latitude: latitude,
            longitude: longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
        }
      },
      error => {
        console.log("***** ", error)
        // getLatLng();
      },
      { timeout: 10000 }
    );
  }

  let onSubmit = values => {
    if (!lat || !long) {
      showInfo(I18n.t('The place must be located on the map'));
      return;
    }
    let _data = {
      countryCode: countryCode,
      countryKey: countryKey,
    };
    if (lat && long) {
      _data.lat = lat;
      _data.long = long;
    }

    _data.city = values.city;
    _data.street = values.street;
    _data.address = values.address;
    _data.phone = values.phone;

    setLoading(true);
    console.log("DATA:::: ", _data);
    if (edit) {
      axios
        .put(`${API_ENDPOINT}/address/${data.id}`, _data)
        .then(res => {
          setLoading(false);
          props.onDone(res.data);
          showSuccess(I18n.t('Done edit address successfully'));
        })
        .catch(error => {
          setLoading(false);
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
    }
    else {
      axios
        .post(`${API_ENDPOINT}/address`, _data)
        .then(res => {
          setLoading(false);
          props.refreshList(['addrList']);
          Navigation.pop();
          showSuccess(I18n.t('Done add address successfully'));
        })
        .catch(error => {
          setLoading(false);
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
    }
  };

  let renderForm = ({ injectFormProps, handleSubmit, errors, setFieldValue }) => (
    <View stretch mt={5} mh={4}>
      <Input
        {...injectFormProps('address')}
        label={I18n.t('addressName')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9"
      />

      <View stretch pt={3}>
        <View style={{ position: 'absolute', left: rtl ? undefined : 10, right: rtl ? 10 : undefined, top: 0, zIndex: 500 }}
          backgroundColor='bg' center>
          <Text color="primaryText" size={6.5} ph={2} bold>{I18n.t('country')}</Text>
        </View>
        <Picker
          setInitialValueAfterFetch={country.id}
          backgroundColor="bg"
          stretch
          flex
          //bw={0}
          //bc="#858F96"
          ph={5}
          size={6.5}
          height={7}
          color="primaryText"
          farArrow
          bw={1} bc="#D9D9D9" borderRadius={0}
          // backgroundColor="primary"
          onChange={value => {
            setFieldValue('country', value.id);
            if (!country || country.id !== value.id) {
              setFieldValue('city', '');
              setCity({});
            }
            setCountry(value);
          }}
          error={errors.country}
          showSearchFilter
          isObject
          apiRequest={{
            url: `${API_ENDPOINT}/country?type=ADDRESS`,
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
      </View>

      <View stretch pt={3}>
        <View style={{ position: 'absolute', left: rtl ? undefined : 10, right: rtl ? 10 : undefined, top: 0, zIndex: 500 }}
          backgroundColor='bg' center>
          <Text color="primaryText" size={6.5} ph={2} bold>{I18n.t('city')}</Text>
        </View>
        <Picker
          setInitialValueAfterFetch={city.id}
          backgroundColor="bg"
          stretch
          flex
          //bw={0}
          //bc="#858F96"
          ph={5}
          size={6.5}
          height={7}
          color="primaryText"
          farArrow
          bw={1} bc="#D9D9D9" borderRadius={0}
          // backgroundColor="primary"
          onChange={value => {
            setFieldValue('city', value.id);
            setCity(value);
          }}
          error={errors.city}
          showSearchFilter
          isObject
          apiRequest={{
            url: `${API_ENDPOINT}/city?type=ADDRESS`,
            headers: {
              'Accept-Language': lang,
            },
            params: {
              country: country ? country.id : undefined,
            },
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
      </View>

      <Input
        {...injectFormProps('street')}
        label={I18n.t('street')}
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" marginTop={6}
      />
      <Input
        {...injectFormProps('phone')}
        label={I18n.t('Telephone number')}
        phone
        height={7} borderRadius={0} size={6.5}
        borderWidth={0.5} bc="#D9D9D9" marginTop={6}
        rightItems={
          <View row mh={3} onPress={() => {
            setCountryModalVisible(true);
          }}>
            <Icon name="keyboard-arrow-down" type="MaterialIcons" color="thirdly" size={10} pt={1} />
            <View mh={0.5} />
            <Text color="thirdly" size={6}>{countryCode}</Text>
          </View>
        }
      />

      <Button
        backgroundColor="primary"
        mt={5}
        title={I18n.t('save')}
        ph={5}
        size={7}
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
        <Header backgroundColor="white" title={I18n.t('Add a new address')} />
        <ScrollView flex stretch pb={6}>
          <View height={45} mt={5} stretch mh={4}>
            <MapView
              style={{ ...StyleSheet.absoluteFillObject }}
              provider="google"
              key={GOOGLE_PLACES_APIKEY}
              rotateEnabled={false}
              initialRegion={{
                latitude: lat ? lat : 30.044384,
                longitude: long ? long : 31.235618,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
              onLongPress={(e) => {
                setLat(e.nativeEvent.coordinate.latitude);
                setLong(e.nativeEvent.coordinate.longitude);
              }}
              ref={mapRef}>
              {lat && long ? <Marker coordinate={{ latitude: lat, longitude: long }} pinColor={colors.thirdly} /> : null}
            </MapView>
          </View>
          <Form
            schema={{
              address: edit ? data.address : '',
              street: edit ? data.street : '',
              phone: edit ? data.phone : '',
              city: edit ? data.city.id : '',
              country: edit ? data.city.country ? data.city.country.id : '' : '',
            }}
            onSubmit={onSubmit}
            render={renderForm}
            validationSchema={validationSchema}
          />
        </ScrollView>
      </View>
      {countryModalVisible && (
        <CountryPicker
          visible={countryModalVisible}
          withFilter
          withCallingCode
          excludeCountries={['IL']}
          preferredCountries={['SA', 'EG']}
          onSelect={country => {
            // this.setState({ countryCode: `${country.callingCode}`, countryKey: `${country.cca2}` });
            setCountryCode(`${country.callingCode}`);
            setCountryKey(`${country.cca2}`);
          }}
          onClose={() => {
            setCountryModalVisible(false);
          }}
        />
      )}
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    country: state.auth.country,
    city: state.auth.city,
    region: state.auth.region,
    rtl: state.lang.rtl,
    user: state.auth.user,
  };
};

export default connect(
  mapStateToProps,
  { refreshList },
)(AddAddress);
