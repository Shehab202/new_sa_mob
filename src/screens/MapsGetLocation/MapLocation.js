/* eslint-disable react/no-did-mount-set-state */
/* eslint-disable quotes */
/* eslint-disable react-native/no-inline-styles */
import React, { Component } from 'react';
import { StyleSheet, Dimensions, Platform, Linking } from 'react-native';
import {
  View,
  Text,
  Button,
  Icon,
  Navigation,
  showError,
  Wrapper,
} from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import { connect } from 'react-redux';
import { GOOGLE_PLACES_APIKEY } from '../../configs';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import axios from 'axios';
import Geolocation from '@react-native-community/geolocation';

// import Geolocation from 'react-native-geolocation-service';
// import ModalOpenGPS from '../../components/Modal/ModalOpenGPS';
import { PERMISSIONS, request } from 'react-native-permissions';
import colors from '../../ui/defaults/colors';

const { width, height } = Dimensions.get('window');

const ASPECT_RATIO = width / height;
const LATITUDE_DELTA = 0.0922;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

class MapLocation extends Component {
  constructor(props) {
    super(props);

    this.state = {
      lat: this.props.point
        ? this.props.point.lat
          ? this.props.point.lat
          : null
        : null,
      long: this.props.point
        ? this.props.point.long
          ? this.props.point.long
          : null
        : null,
      address: this.props.address,
      longitudeDelta: LONGITUDE_DELTA,
      latitudeDelta: LATITUDE_DELTA,
    };
    this.mapRef = null;
    this.marker = null;
  }
  componentDidMount() {
    if (this.props.point && this.props.point.lat) {
      this.setState({
        lat: this.props.point.lat,
        long: this.props.point.long,
      });
      return;
    }
    this._requestPermission();
  }

  getLatLng() {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;

        // if (this.props.returnLocation) {
        //   this.props.returnLocation(pos);
        // }

        this.setState({
          lat: latitude,
          long: longitude,
        });
        this.reverseGeoLocation({latitude: latitude, longitude: longitude});

        // this.mapRef.animateToRegion({
        //   latitude: latitude,
        //   longitude: longitude,
        //   latitudeDelta: this.state.latitudeDelta,
        //   longitudeDelta: this.state.longitudeDelta,
        // });
      },
      error => {
        console.log("***** ",error)
        // this.getLatLng();
      },
      { timeout: 10000}
    );
  }

  _requestPermission() {
    let permission =
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION;
    request(permission).then(result => {
      if (result === 'granted') {
        this.getLatLng();
      } else {
        Platform.OS === 'ios'
          ? Linking.openURL('app-settings://Photos')
          : this._requestPermission();
      }
    });
  }

  geoCoding = location => {
    try {
      axios
        .get(
          `https://maps.googleapis.com/maps/api/geocode/json?address=${location}&key=${GOOGLE_PLACES_APIKEY}&language=${this.props.lang
          }`,
        )
        .then(res => {
          this.setState({
            lat: res.data.results[0].geometry.location.lat,
            long: res.data.results[0].geometry.location.lng,
          });
          // this.mapRef.animateToRegion({
          //   latitude: res.data.results[0].geometry.location.lat,
          //   longitude: res.data.results[0].geometry.location.lng,
          //   latitudeDelta: this.state.latitudeDelta,
          //   longitudeDelta: this.state.longitudeDelta,
          // });
        })
        .catch(error => { });
    } catch (error) { }
  };

  reverseGeoLocation = location => {
    try {
      axios
        .get(
          // eslint-disable-next-line prettier/prettier
          `https://maps.googleapis.com/maps/api/geocode/json?address=${location.latitude},${location.longitude}&key=${GOOGLE_PLACES_APIKEY}&result_type=street_address&language=ara`,
        )
        .then(res => {
          this.setState({address: res.data.results[0].formatted_address});
        })
        .catch(error => {});
    } catch (error) {}
  };

  longPress(e) {
    // this.mapRef.animateToRegion({
    //   latitude: e.nativeEvent.coordinate.latitude,
    //   longitude: e.nativeEvent.coordinate.longitude,
    //   latitudeDelta: this.state.latitudeDelta,
    //   longitudeDelta: this.state.longitudeDelta,
    // });
    this.setState({
      lat: e.nativeEvent.coordinate.latitude,
      long: e.nativeEvent.coordinate.longitude,
    });
    this.reverseGeoLocation({
      latitude: e.nativeEvent.coordinate.latitude,
      longitude: e.nativeEvent.coordinate.longitude,
    });
  }

  render() {
    return (
      <Wrapper>
        <View flex stretch testConnection>
          <Header backgroundColor="white" title={I18n.t('Add a new address')} />
          <View flex stretch center>
            <MapView
              style={{ ...StyleSheet.absoluteFillObject }}
              provider={PROVIDER_GOOGLE}
              region={
                this.state.lat && this.state.long
                  ? {
                    latitude: this.state.lat,
                    longitude: this.state.long,
                    latitudeDelta: LATITUDE_DELTA,
                    longitudeDelta: LONGITUDE_DELTA,
                  }
                  : {
                    latitude: 30.0446504,
                    longitude: 31.2367137,
                    latitudeDelta: LATITUDE_DELTA,
                    longitudeDelta: LONGITUDE_DELTA,
                  }
              }
              ref={r => (this.mapRef = r)}
              // mapType="satellite"
              onLongPress={
                this.props.dataView ? undefined : event => this.longPress(event)
              }>
              {this.state.lat ? (
                <Marker
                  coordinate={{
                    latitude: this.state.lat,
                    longitude: this.state.long,
                  }}
                  draggable={true}
                  onDrag={event => {
                    this.longPress(event);
                  }}>
                  <View p={5} center>
                    <Icon
                      name="map-marker-outline"
                      type="MaterialCommunityIcons"
                      color="secondary"
                      size={15}
                    />
                  </View>
                </Marker>
              ) : null}
            </MapView>
            {this.props.dataView ? null : (
              <View
                stretch
                width={100}
                style={{
                  position: 'absolute',
                  top: 0,
                }}>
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
                  <View flex={0.5} backgroundColor="transparent" stretch />
                </View>
                <View mh={8} elevation={5} center stretch>
                  <View
                    center
                    stretch
                    p={5}
                    row
                    spaceBetween
                    onPress={() => {
                      Navigation.push({
                        name: 'Suggestions',
                        passProps: {
                          setLocation: name => {
                            this.setState({ address: name });
                            this.geoCoding(name);
                          },
                        },
                      });
                    }}>
                    <Text color="gray">
                      {I18n.t(`I'm looking for the place`)}
                    </Text>
                    <Icon name="search1" type="AntDesign" color="gray" mr={4} size={10} />
                  </View>
                </View>
              </View>
            )}
            {/* <Text
              color="primary"
              mh={10}
              style={{position: 'absolute', top: 5, textAlign: 'center'}}>
              {I18n.t('longPress')}
            </Text> */}
            <View
              stretch
              style={{ position: 'absolute', left: 0, right: 0, bottom: 10 }}
              mh={6}
            // mv={10}
            // pv={4}
            // ph={6}
            // backgroundColor="white"
            >
              <Text
                center
                stretch
                color={colors.primary}
                pb={4}
                onPress={() => {
                  this.setState({address: null});
                }}>
                {this.state.address}
              </Text>

              {this.props.dataView ? null : (
                <Button
                  title={I18n.t('Confirm')}
                  stretch
                  backgroundColor="secondary"
                  onPress={() => {
                    if (!this.state.lat) {
                      showError(I18n.t('The place must be located on the map'));
                      Navigation.pop();
                    } else {
                      this.props.onDone({
                        lat: this.state.lat,
                        long: this.state.long,
                        address: this.state.address,
                      });
                      Navigation.pop();
                    }
                  }}
                />
              )}
            </View>
          </View>
        </View>
      </Wrapper>
    );
  }
}

const mapStateToProps = state => ({
  rtl: state.lang.rtl,
  lang: state.lang.lang,
  token: state.auth.token,
});

export default connect(mapStateToProps)(MapLocation);
