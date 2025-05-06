import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Modal, View, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { Text, Button } from "../Components";
import { scale } from "../Utils/responsiveUtils";
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { pick, types } from '@react-native-documents/picker';

const ImagePicker = (props) => {
    const { t, i18n } = useTranslation();

    const options = {
        mediaType: 'photo',
        quality: 0.7,
        presentationStyle: 'overCurrentContext',
        selectionLimit: props.limit ? props.limit : 1,
    }

    const cameraFn = () => {
        launchCamera(options, (response) => {
            console.log("RESPONSE:::: ", response);
            if (response.didCancel) {
                props.dismiss();
            }
            else if (response.errorCode === 'permission') {
                // display permission needed msg
            }
            else if (response.assets && response.assets.length > 0) {
                props.onDone(props.limit ? response.assets : {
                    uri: response.assets[0].uri,
                    type: response.assets[0].type ? response.assets[0].type : 'image/png',
                    name: response.assets[0].fileName ? response.assets[0].fileName : 'fileName',
                });
            }
        });
    }

    const galleryFn = () => {
        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                // props.dismiss();
            }
            else if (response.errorCode === 'permission') {
                // display permission needed msg
            }
            else if (response.assets && response.assets.length > 0) {
                props.onDone(props.limit ? response.assets : {
                    uri: response.assets[0].uri,
                    type: response.assets[0].type ? response.assets[0].type : 'image/png',
                    name: response.assets[0].fileName ? response.assets[0].fileName : 'fileName',
                });
            }
        });
    }

    const pdfFileFn = async () => {
        try {
            const response = await pick({
                type: [types.pdf],
            });
            console.log("PICK RESULT::: ", response);
            props.onDone(props.limit ? response : {
                uri: response[0].uri,
                type: response[0].type ? response[0].type : 'application/pdf',
                name: response[0].name ? response[0].name : 'pdfFile',
            });
        }
        catch(error) {
            console.log("OPEN FILE ERROR::: ", error);
        } 
    }


    return (
        <Modal visible={props.visible} animationType="none" transparent={true}>
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                <View style={{
                    alignSelf: 'stretch', justifyContent: 'center', marginHorizontal: scale(20), borderRadius: scale(15),
                    paddingHorizontal: scale(15), paddingVertical: scale(10), backgroundColor: 'white',
                }}>
                    <Text size={8} semiBold>{t('chooseImageFrom')}</Text>
                    <View style={{ alignSelf: 'stretch', marginTop: scale(10) }}>
                        <Button size={7} title={t('cameraChoice')} style={{ paddingHorizontal: 0, paddingVertical: 0, marginBottom: scale(5) }} onPress={() => {
                            cameraFn();
                        }} />
                        <View style={{ marginHorizontal: scale(10), borderBottomColor: '#F2F2F2', borderBottomWidth: 1.5 }} />
                        <Button size={7} title={t('libraryChoice')} style={{ paddingHorizontal: 0, paddingVertical: 0, marginTop: scale(5) }} onPress={() => {
                            galleryFn();
                        }} />
                        {props.pdfPicker ? <View style={{ marginHorizontal: scale(10), borderBottomColor: '#F2F2F2', borderBottomWidth: 1.5 }} /> : null}
                        {props.pdfPicker ? <Button size={7} title={t('deviceFiles')} style={{ paddingHorizontal: 0, paddingVertical: 0, marginTop: scale(5) }} onPress={() => {
                            // galleryFn();
                            pdfFileFn();
                        }} /> : null}
                        <View style={{ alignSelf: 'flex-end' }}>
                            <Button size={7} title={t('CANCEL')} style={{ paddingHorizontal: 0, paddingVertical: 0 }} onPress={() => {
                                props.dismiss();
                            }} />
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

export default ImagePicker;