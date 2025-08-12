import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform, Linking, Animated } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { convertMileToKm } from '../../Utils/HelperFunctions';

const ProductSpecs = (props) => {
    const { t } = useTranslation();
    const { data } = props;
    const { rtl, company } = useSelector(state => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }));

    const renderInfoRow = (image, title, text, big = false) => {
        return (
            <View style={{
                alignSelf: "stretch", flexDirection: 'row', alignItems: 'center', paddingVertical: scale(8),
                borderBottomWidth: 1, borderColor: "rgba(46, 124, 190, 0.1)", marginHorizontal: scale(10)
            }}>
                <View style={{ alignItems: 'center', justifyContent: "center", backgroundColor: "white", ...defaultStyles.circle(8) }}>
                    <Image source={image} equalSize={big ? 5 : 4.5} resizeMode="contain" />
                </View>
                <View style={{ flex: 1, justifyContent: 'center' }}>
                    <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(6), marginTop: scale(4) }}>{`${title}: ${text}`}</Text>
                </View>
            </View>
        );
    }

    return (
        <View style={{ alignSelf: 'stretch', marginHorizontal: scale(20), marginTop: scale(4) }}>
            <View style={{ alignSelf: 'stretch', alignItems: 'center' }}>
                <Image source={Images.detailsTabGrad} width={10} height={6} />
                <Text color={colors.textSecondary} size={8} bold style={{ marginTop: -scale(25) }}>{t('details')}</Text>
                <Text color="#5C5C5C" size={6.5} style={{ lineHeight: lineScale(8.5), marginTop: scale(2) }}>{t('detailsDesc')}</Text>
            </View>
            <View style={{ alignSelf: "stretch", backgroundColor: "#EBF2F9", borderRadius: 10, marginTop: scale(10) }}>
                {data.class ? renderInfoRow(Images.brandInfo, t('class'), typeof data.class.name === 'object' ? rtl ? data.class.name.ar : data.class.name.en : data.class.name) : null}
                {data.carType ? renderInfoRow(Images.typeInfo, t('carType'), typeof data.carType.name === 'object' ? rtl ? data.carType.name.ar : data.carType.name.en : data.carType.name) : null}
                {data.model ? renderInfoRow(Images.modelInfo, t('model'), data.model) : null}
                {data.structureType ? renderInfoRow(Images.structureInfo, t('structureType'), typeof data.structureType.name === 'object' ? rtl ? data.structureType.name.ar : data.structureType.name.en : data.structureType.name, true) : null}
                {data.seats ? renderInfoRow(Images.seatInfo, t('seatType'), typeof data.seats.name === 'object' ? rtl ? data.seats.name.ar : data.seats.name.en : data.seats.name) : null}
                {data.cylindersNumber ? renderInfoRow(Images.cylinderInfo, t('cylinders'), data.cylindersNumber) : null}
                {data.transmission ? renderInfoRow(Images.transmissionInfo, t('transmission'), typeof data.transmission.name === 'object' ? rtl ? data.transmission.name.ar : data.transmission.name.en : data.transmission.name, true) : null}
                {data.cameraType ? renderInfoRow(Images.webInfo, t('camera1'), data.cameraType ? typeof data.cameraType.name === 'object' ? rtl ? data.cameraType.name.ar : data.cameraType.name.en : data.cameraType.name : t('na')) : null}
                {data.fuelType ? renderInfoRow(Images.fuelTypeInfo, t('fuelType'), typeof data.fuelType.name === 'object' ? rtl ? data.fuelType.name.ar : data.fuelType.name.en : data.fuelType.name) : null}
                {data.carStatus ? renderInfoRow(Images.statusInfo, t('status'), typeof data.carStatus.name === 'object' ? rtl ? data.carStatus.name.ar : data.carStatus.name.en : data.carStatus.name, true) : null}
                {data.counter ? renderInfoRow(Images.meterInfo, t('speedometer'), `${convertMileToKm(data.counter, data.counterType.id)} ${t('km')}`) : null}
                {data.insurancePeriod ? renderInfoRow(Images.warrantyInfo, t('carWarranty'), typeof data.insurancePeriod === 'object' ? rtl ? data.insurancePeriod.ar : data.insurancePeriod.en : data.insurancePeriod) : null}
                {data.supplier ? renderInfoRow(Images.importTimeInfo, t('carImportTime'), typeof data.supplier.name === 'object' ? rtl ? data.supplier.name.ar : data.supplier.name.en : data.supplier.name) : null}
                {data.location ? renderInfoRow(Images.carLocInfo, t('carLocation'), typeof data.location.name === 'object' ? rtl ? data.location.name.ar : data.location.name.en : data.location.name) : null}
                {data.horsePower ? renderInfoRow(Images.hpInfo, t('horsePower'), `${data.horsePower}`) : null}
                {data.sunroof ? renderInfoRow(Images.roofInfo, t('sunroof'), data.sunroof ? typeof data.sunroof.name === 'object' ? rtl ? data.sunroof.name.ar : data.sunroof.name.en : data.sunroof.name : t('na')) : null}
                {data.batteryRange ? renderInfoRow(Images.batteryInfo, t('batteryRange'), `${data.batteryRange}`) : null}
                {data.supplyPeriod ? renderInfoRow(Images.importTimeInfo, t('supplyPeriodForKSA'), `${data.supplyPeriod}`) : null}
            </View>
        </View>
    );
}

export default ProductSpecs;