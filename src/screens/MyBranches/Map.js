import React, { useState, useEffect, useRef } from 'react';
import MapView, { Marker } from "react-native-maps";

import { StyleSheet, Linking, Alert, Platform } from 'react-native';
import { Icon, showError, View, Text } from '../../ui';
import colors from '../../ui/defaults/colors';
import { PERMISSIONS, request } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import { GOOGLE_PLACES_APIKEY } from '../../configs';

const Map = props => {
    const [initialRegion, setInitialRegion] = useState({
        latitude: 30.0540657,
        longitude: 31.2055333,
        latitudeDelta: 0.0122,
        longitudeDelta: 0.0011,
    });
    const [userLocation, setUserLocation] = useState(null);
    const [mapReady, setMapReady] = useState(false);
    const ref = useRef(null);
    useEffect(() => {
        if (props.data && props.data.length > 0) {
            if (ref.current) {
                let coords = [];
                props.data.map((item) => {
                    coords.push({ latitude: item.lat, longitude: item.long });
                })
                setTimeout(() => {
                    ref.current.fitToCoordinates(coords, {
                        edgePadding: {
                            top: 250,
                            bottom: 100,
                            right: 100,
                            left: 100
                        },
                    });
                }, 500);
            }
        }
        else {
            _requestPermission();
        }
    }, [props.data, ref.current, mapReady]);

    const openGoogleMaps = () => {
        const url = `https://www.google.com/maps/dir/?api=1&travelmode=driving&dir_action=navigate&destination=${props.goMap.lat},${props.goMap.long}`;
        Linking.openURL(url).catch((err) => { showError(I18n.t('error')) });
    }

    useEffect(() => {
        if (props.goMap) {
            console.log("rops.goMap", props.goMap)
            openGoogleMaps()
        }
    }, [props.goMap])
    useEffect(() => {
        if (props.selected) {
            setInitialRegion({
                latitude: props.selected.lat,
                longitude: props.selected.long,
                latitudeDelta: 0.0122,
                longitudeDelta: 0.0011,
            })
        }
    }, [props.selected]);

    const getLatLng = () => {
        Geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;

                setInitialRegion({
                    latitude: latitude,
                    longitude: longitude,
                    latitudeDelta: 0.0122,
                    longitudeDelta: 0.0011,
                })

                setUserLocation(
                    {
                        latitude: latitude,
                        longitude: longitude,
                        latitudeDelta: 0.0122,
                        longitudeDelta: 0.0011,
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
            key={GOOGLE_PLACES_APIKEY}
            ref={ref}
            onMapReady={() => {
                setMapReady(true);
            }}
        >
            {props.data && props.data.length > 0 &&
                props.data.map((item, index) =>
                    <Marker coordinate={{ latitude: item.lat, longitude: item.long }}>
                        <View center>
                            <View center elevation={6} borderRadius={10} pv={1} ph={6} mb={2}>
                                <Text color="priamryText" size={5.5} mt={-2}>{item.name}</Text>
                            </View>
                            <Icon
                                name="location-on"
                                type="MaterialIcons"
                                color={colors.thirdly}
                                size={20}
                            />
                        </View>
                    </Marker>
                )
            }
        </MapView >
    );
    return (
        <View height={38} stretch backgroundColor={colors.secondary} mt={10} mh={4} mb={2}>
            {renderMap()}
        </View>
    );
}
export default Map;