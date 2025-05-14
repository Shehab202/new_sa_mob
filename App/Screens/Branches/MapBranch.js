import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import MapView, { Marker } from 'react-native-maps';

const MapBranch = (props) => {
    const { lat, long } = props;
    const mapRef = useRef();
    const [mapReady, setMapReady] = useState(false);

    return (
        <View style={{ alignSelf: 'stretch', flex: 1 }}>
            <MapView style={{ ...StyleSheet.absoluteFillObject }} provider="google" ref={mapRef}
                initialRegion={{
                    latitude: lat, longitude: long, latitudeDelta: 0.005, longitudeDelta: 0.0004,
                }} onMapReady={() => {
                    setMapReady(true);
                }}>
                {mapReady ? <Marker coordinate={{ latitude: lat, longitude: long }}>
                    <Image source={Images.mapPinRed} equalSize={7} resizeMode="contain" />
                </Marker> : null}
            </MapView>
            <TouchableOpacity activeOpacity={0.8} onPress={() => {
                if (mapRef.current) {
                    mapRef.current.animateToRegion({ latitude: lat, longitude: long, latitudeDelta: 0.005, longitudeDelta: 0.0004 });
                }
            }} style={{
                position: "absolute", bottom: 10, left: 10, backgroundColor: "white", zIndex: 101,
                width: scaledWidth(9), height: scaledWidth(9), borderRadius: 5, alignItems: 'center', justifyContent: "center",
                borderWidth: 1, borderColor: colors.textSecondary
            }}>
                <Icon name="my-location" type="MaterialIcons" color="black" size={10} />
            </TouchableOpacity>
        </View>
    );
}

export default MapBranch;