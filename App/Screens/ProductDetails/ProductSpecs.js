import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View, ScrollView, I18nManager, FlatList, Platform } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Images from '../../Assets/Images';
import { Empty, Header, Icon, Image, Input, LottieLoading, RadioButton, Switch, Text } from '../../Components';
import { updateUser } from '../../Redux/auth';
import { setLangStorage } from '../../Redux/lang';
import colors from '../../Utils/colors';
import defaultStyles from '../../Utils/defaultStyles';
import { lineScale, scale, scaledHeight, scaledWidth } from '../../Utils/responsiveUtils';
import { API_ENDPOINT } from '../../configs';

const ProductSpecs = (props) => {
    const { t } = useTranslation();
    const { data } = props;
    const { rtl, company } = useSelector(state => ({
        rtl: state.lang.rtl,
        company: state.auth.company,
    }))
    const [choice, setChoice] = useState('DETAILS');

    const renderInfoRow = (image, title, text, big = false) => {
        return (
            <View style={{ alignSelf: "stretch", flexDirection: 'row', alignItems: 'center', marginVertical: scale(2) }}>
                <View style={{ alignItems: 'center', justifyContent: "center", backgroundColor: "#ECECEC", ...defaultStyles.circle(8) }}>
                    <Image source={image} equalSize={big ? 5 : 4.5} resizeMode="contain" />
                </View>
                <View style={{ flex: 1 }}>
                <Text color={colors.textFourth} size={6.5} style={{ lineHeight: lineScale(8.5), paddingHorizontal: scale(6), marginTop: scale(4) }}>{`${title}: ${text}`}</Text>
                </View>
            </View>
        );
    }

    const renderDetails = () => {
        if (choice === 'DETAILS') {
            return (
                <View style={{ alignSelf: 'stretch' }}>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ flex: 1 }}>
                            {renderInfoRow(Images.brandInfo, t('class'), typeof data.class.name === 'object' ? rtl ? data.class.name.ar : data.class.name.en : data.class.name)}
                            {renderInfoRow(Images.typeInfo, t('carType'), typeof data.carType.name === 'object' ? rtl ? data.carType.name.ar : data.carType.name.en : data.carType.name)}
                            {renderInfoRow(Images.modelInfo, t('model'), typeof data.model.name === 'object' ? rtl ? data.model.name.ar : data.model.name.en : data.model.name)}
                            {renderInfoRow(Images.structureInfo, t('structureType'), typeof data.structureType.name === 'object' ? rtl ? data.structureType.name.ar : data.structureType.name.en : data.structureType.name, true)}
                            {renderInfoRow(Images.statusInfo, t('status'), data.carStatus === 'NEW' ? t('new') : t('used'), true)}
                            {data.seats ? renderInfoRow(Images.seatInfo, t('class'), typeof data.seats.name === 'object' ? rtl ? data.seats.name.ar : data.seats.name.en : data.seats.name) : null}
                            {data.counter ? renderInfoRow(Images.meterInfo, t('speedometer'), typeof data.counter === 'object' ? rtl ? data.counter.ar : data.counter.en : data.counter) : null}
                        </View>
                        <View style={{ alignSelf: 'stretch', borderRightWidth: 1, borderRightColor: "#E9E9E9" }} />
                        <View style={{ flex: 1.15, paddingStart: scale(15) }}>
                            {renderInfoRow(Images.cylinderInfo, t('cylinders'), data.cylindersNumber)}
                            {renderInfoRow(Images.transmissionInfo, t('transmission'), typeof data.transmission === 'object' ? rtl ? data.transmission.ar : data.transmission.en : data.transmission, true)}
                            {renderInfoRow(Images.webInfo, t('camera1'), data.cameraType ? t(`${data.cameraType}`) : t('na'))}
                            {renderInfoRow(Images.roofInfo, t('sunroof'), data.sunroof ? t(`${data.sunroof}`) : t('na'))}
                            {data.insurancePeriod ? renderInfoRow(Images.warrantyInfo, t('carWarranty'), typeof data.insurancePeriod === 'object' ? rtl ? data.insurancePeriod.ar : data.insurancePeriod.en : data.insurancePeriod) : null}
                            {data.supplier ? renderInfoRow(Images.importTimeInfo, t('carImportTime'), typeof data.supplier.name === 'object' ? rtl ? data.supplier.name.ar : data.supplier.name.en : data.supplier.name) : null}
                            {renderInfoRow(Images.fuelTypeInfo, t('fuelType'), typeof data.fuelType === 'object' ? rtl ? data.fuelType.ar : data.fuelType.en : data.fuelType)}
                        </View>
                    </View>

                    <View style={{ alignSelf: 'stretch' }}>
                    {renderInfoRow(Images.carLocInfo, t('carLocation'), typeof data.city.name === 'object' ? rtl ? data.city.name.ar : data.city.name.en : data.city.name)}
                    {data.supplyPeriod ? renderInfoRow(Images.importTimeInfo, t('supplyPeriodForKSA'), typeof data.supplyPeriod === 'object' ? rtl ? data.supplyPeriod.ar : data.supplyPeriod.en : data.supplyPeriod) : null}
                    </View>
                </View>
            );
        }
    }

    const renderSpecs = () => {
        if (choice === "SPECS" && data.additionalSpecifications && data.additionalSpecifications.length > 0) {
            let _all = data.additionalSpecifications.map((item, index) => {
                return (
                    <View style={{ alignSelf: "stretch" }}>
                        <Text color={colors.textFourth} size={6} style={{ lineHeight: lineScale(8) }}>{item ? typeof item.name === 'object' ? rtl ? item.name.ar : item.name.en : item.name : ''}</Text>
                    </View>
                );
            });
            return (
                <View style={{ alignSelf: "stretch" }}>
                    <TouchableOpacity activeOpacity={0.8} onPress={() => {

                    }} style={{
                        flexDirection: 'row', borderWidth: 1, borderColor: "#D8D8D8", backgroundColor: "rgba(39, 186, 50, 0.17)", borderRadius: 20 + scale(10),
                        paddingHorizontal: scale(5), paddingVertical: scale(4), alignItems: "center", marginBottom: scale(6)
                    }}>
                        <View style={{ backgroundColor: "white", alignItems: 'center', justifyContent: "center", ...defaultStyles.circle(12) }}>
                            <Image source={Images.whatsGif} equalSize={8} resizeMode="contain" />
                        </View>
                        <View style={{ flex: 1, paddingHorizontal: scale(10), justifyContent: "center" }}>
                            <Text color="#308612" size={6.5} style={{ lineHeight: lineScale(9) }}>{t('specsInfoSend')}</Text>
                        </View>
                        <Icon name="arrow-back-ios" type="MaterialIcons" color={"#308612"} size={8} reverse style={{ paddingHorizontal: scale(10) }} />
                    </TouchableOpacity>
                    {_all}
                </View>
            );
        }
        return;
    }

    const renderWarranty = () => {
        if (choice === "WARRANTY" && data.warrantyCoverage && data.warrantyCoverage.length > 0) {
            let _all = data.warrantyCoverage.map((item, index) => {
                return (
                    <View style={{ alignSelf: "stretch" }}>
                        <Text color={colors.textFourth} size={6} style={{ lineHeight: lineScale(8) }}>{item.title}</Text>
                        {data.warrantyCoverage[index].description.map((item2, index2) => (
                            <Text color={colors.textFourth} size={6} style={{ lineHeight: lineScale(8) }}>{typeof item2 === 'object' ? rtl ? item2.ar : item2.en : item2}</Text>
                        ))}
                    </View>
                );
            });
            return _all;
        }
        return;
    }

    return (
        <View style={{ alignSelf: 'stretch', marginTop: scale(6), marginHorizontal: scale(20), borderTopWidth: 1, borderTopColor: "#E9E9E9", paddingTop: scale(10) }}>
            <View style={{ flexDirection: 'row', alignItems: "center" }}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    setChoice("DETAILS");
                }} style={{ flex: 1, alignItems: "center", justifyContent: "center", borderRadius: 20, backgroundColor: choice === 'DETAILS' ? colors.buttonPrimary : "#ECECEC", paddingTop: scale(8), paddingBottom: scale(6) }}>
                    <Text size={6.5} color={choice === 'DETAILS' ? "white" : "#636270"} style={{ lineHeight: lineScale(8.5) }}>{t('details')}</Text>
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(3) }} />
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    setChoice("SPECS");
                }} style={{ flex: 1, alignItems: "center", justifyContent: "center", borderRadius: 20, backgroundColor: choice === 'SPECS' ? colors.buttonPrimary : "#ECECEC", paddingTop: scale(8), paddingBottom: scale(6) }}>
                    <Text size={6.5} color={choice === 'SPECS' ? "white" : "#636270"} style={{ lineHeight: lineScale(8.5) }}>{t('additionalSpecs')}</Text>
                </TouchableOpacity>
                <View style={{ marginHorizontal: scale(3) }} />
                <TouchableOpacity activeOpacity={0.8} onPress={() => {
                    setChoice("WARRANTY");
                }} style={{ flex: 1, alignItems: "center", justifyContent: "center", borderRadius: 20, backgroundColor: choice === 'WARRANTY' ? colors.buttonPrimary : "#ECECEC", paddingTop: scale(8), paddingBottom: scale(6) }}>
                    <Text size={6.5} color={choice === 'WARRANTY' ? "white" : "#636270"} style={{ lineHeight: lineScale(8.5) }}>{t('warrantyCoverage')}</Text>
                </TouchableOpacity>
            </View>

            <View style={{ alignSelf: 'stretch', paddingTop: scale(10) }}>
                {renderDetails()}
                {renderSpecs()}
                {renderWarranty()}
            </View>
        </View>
    );
}

export default ProductSpecs;