import React, { useState, useEffect, useRef } from 'react';
import MapView, { Marker } from "react-native-maps";

import { StyleSheet, Linking, Alert, Platform } from 'react-native';
import { Icon, showError, View } from '../../ui';
import colors from '../../ui/defaults/colors';
import { PERMISSIONS, request } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';

const Map = props => {
    const [initialRegion, setInitialRegion] = useState({
        latitude: 30.0540657,
        longitude: 31.2055333,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    });
    const [userLocation, setUserLocation] = useState(null);
    const ref = useRef();
    useEffect(() => {
        if (props.data && props.data.length > 0) {
            setInitialRegion({
                latitude: props.data[0].lat,
                longitude: props.data[0].long,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
            })
        }
        else {
            _requestPermission();
        }
    }, [props.data]);

    const openGoogleMaps = () => {
        const url = `https://www.google.com/maps/dir/?api=1&travelmode=driving&dir_action=navigate&origin=${userLocation.latitude},${userLocation.longitude}&destination=${props.goMap.lat},${props.goMap.long}`;
        Linking.openURL(url).catch((err) => { showError(I18n.t('error')) });
    }

    useEffect(() => {
        if (props.goMap) {
            console.log("rops.goMap", props.goMap)
            openGoogleMaps()
        }
    }, [props.goMap])
    useEffect(() => {
        if (props.selected)
            setInitialRegion({
                latitude: props.selected.lat,
                longitude: props.selected.long,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
            })
    }, [props.selected]);

    const getLatLng = () => {
        Geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;

                setInitialRegion({
                    latitude: latitude,
                    longitude: longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                })

                setUserLocation(
                    {
                        latitude: latitude,
                        longitude: longitude,
                        latitudeDelta: 0.0922,
                        longitudeDelta: 0.0421,
                    }
                )
                // mapRef.animateToRegion({
                //   latitude: latitude,
                //   longitude: longitude,
                //   latitudeDelta: state.latitudeDelta,
                //   longitudeDelta: state.longitudeDelta,
                // });
            },
            error => {
                console.log("***** ", error)
                // getLatLng();
            },
            { timeout: 10000 }
        );
    }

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

    const renderMap = () => (
        <MapView
            style={{ ...StyleSheet.absoluteFillObject }}
            provider="google"
            rotateEnabled={false}
            region={initialRegion}
            ref={ref}
        >
            {props.data && props.data.length > 0 &&
                props.data.map((item, index) =>
                    <Marker coordinate={{ latitude: item.lat, longitude: item.long }} >
                        <View center>
                            <Icon
                                name="location-on"
                                type="MaterialIcons"
                                color={colors.primary}
                                size={20}
                            />
                        </View>
                    </Marker>
                )
            }
        </MapView >
    );
    return (
        <View height={35} stretch backgroundColor={colors.secondary}
            mv={10} mh={5} elevation={5}>
            {renderMap()}
        </View>
    );
}
export default Map;