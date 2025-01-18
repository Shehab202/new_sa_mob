import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Button, Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import ShowMessage from '../../Utils/ShowMessage';
import { PERMISSIONS, request, check, RESULTS, openSettings } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import { useNavigation } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';

const AddressMap = (props) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { edit } = props;
    const [location, setLocation] = useState(props.location);
    const [mapReady, setMapReady] = useState(false);
    const mapRef = useRef();

    useEffect(() => {
        if (!edit) {
            _requestPermission();
        }
    }, []);

    const _requestPermission = async () => {
        try {
            let permission = Platform.OS === 'ios' ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION;
            let checkResponse = await check(permission);
            // console.log("CHECK RESPONSE:::: ", checkResponse);
            if (checkResponse !== RESULTS.GRANTED) {
                let permissionResponse = await request(permission);
                // console.log("REQUEST RESPONSE:::: ", permissionResponse);
                if (permissionResponse === RESULTS.GRANTED) {
                    getLocation();
                    return;
                }
                ShowMessage(t('locationPermissionNotGranted'), 'info');
                return;
            }
            getLocation();
        }
        catch (error) {
            // console.log("REQUEST CHECK ERROR::: ", error);
        }
    }

    const getLocation = () => {
        Geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            // console.log("COORDS SET:::: ", position.coords);
            setLocation({ lat: position.coords.latitude, long: position.coords.longitude });
            props.onLocationChange({ lat: position.coords.latitude, long: position.coords.longitude });
            if (mapRef.current) {
                mapRef.current.animateToRegion({
                    latitude: latitude,
                    longitude: longitude,
                    latitudeDelta: 0.005, longitudeDelta: 0.0004
                });
            }
        },
            error => {
                console.log("LOCATION ERROR ", error)
            },
            { timeout: 10000 }
        );
    }

    return (
        <View style={{ height: scaledHeight(30), borderRadius: 15, borderWidth: 1, borderColor: "#E8E8E8", marginHorizontal: scale(20), marginTop: scale(10), overflow: "hidden" }}>
            <MapView style={{ ...StyleSheet.absoluteFillObject }} provider="google" ref={mapRef}
                region={{
                    latitude: location.lat, longitude: location.long, latitudeDelta: 0.005, longitudeDelta: 0.0004,
                }} onLongPress={(e) => {
                    // console.log("LONG PRESSED:::: ", e.nativeEvent.coordinate);
                    setLocation({ lat: e.nativeEvent.coordinate.latitude, long: e.nativeEvent.coordinate.longitude });
                    props.onLocationChange({ lat: e.nativeEvent.coordinate.latitude, long: e.nativeEvent.coordinate.longitude });
                }} onMapReady={() => {
                    setTimeout(() => {
                        setMapReady(true);
                    }, 400);
                }}>
                <MapView.Marker tracksViewChanges={mapReady ? false : true} key={1} coordinate={{ latitude: location.lat, longitude: location.long }}>
                    <Image source={Images.mapPinRed} equalSize={7} resizeMode="contain" />
                </MapView.Marker>
            </MapView>
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                if (mapRef.current) {
                    mapRef.current.animateToRegion({ latitude: location.lat, longitude: location.long, latitudeDelta: 0.005, longitudeDelta: 0.0004 });
                }
            }} style={{
                position: "absolute", bottom: 10, right: 10, backgroundColor: "white", zIndex: 101,
                width: scaledWidth(9), height: scaledWidth(9), borderRadius: 5, alignItems: 'center', justifyContent: "center",
                borderWidth: 1, borderColor: colors.textSecondary
            }}>
                <Icon name="my-location" type="MaterialIcons" color="black" size={10} />
            </TouchableOpacity>
        </View>
    );
}

export default AddressMap;
