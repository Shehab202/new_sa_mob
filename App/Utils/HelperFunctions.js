import { Linking } from 'react-native';
import { GOOGLE_API_KEY, GOOGLE_MAPS_GEOCODING, WEB_LINK } from "../configs";
import { Api } from "./api";

export const compareObjects = (obj1, obj2) => {
    let obj1Keys = Object.keys(obj1);
    let obj2Keys = Object.keys(obj2);

    if (obj1Keys.length !== obj2Keys.length) {
        return false;
    }

    for (let key of obj1Keys) {
        if (obj1Keys[key] !== obj2Keys[key]) {
            return false;
        }
    }

    return true;
}

export const geoCodeAddress = async (address, isId) => {
    let params = isId ? `place_id=${address}` : `address=${address}`;
    try {
        let response = await Api.get(`${GOOGLE_MAPS_GEOCODING}?${params}&key=${GOOGLE_API_KEY}`);
        console.log("RESPONSE:::: ", response);
        if (response.data && response.data.status === 'OK'
            && response.data.results && response.data.results.length > 0) {
            return response.data.results[0].geometry.location;
        }
        else {
            throw response.data ? response.data.status : 'error';
        }
    }
    catch (error) {
        throw error;
    }
}

export const reverseGeoCodeLocation = async (location) => {
    try {
        let response = await Api.get(`${GOOGLE_MAPS_GEOCODING}?latlng=${location.latitude},${location.longitude}&key=${GOOGLE_API_KEY}`);
        console.log("RESPONSE:::: ", response);
        if (response.data && response.data.status === 'OK'
            && response.data.results && response.data.results.length > 0) {
            return response.data.results[0].formatted_address;
        }
        else {
            throw response.data ? response.data.status : 'error';
        }
    }
    catch (error) {
        throw error;
    }
}

export const parsePagedQueryData = (pagedData) => {
    if (pagedData.data) {
        if (pagedData.data.pages) {
            let _data = [];
            pagedData.data.pages.map(page => {
                _data.push(...page);
            })
            return _data;
        }
        return [];
    }
    return [];
}

export const goToRefrernce = (data, nav) => {
    console.log("DATA REFERENCE OF SLIDER:::: ", data);
    if (!data || !data.referenceType || !data.reference) {
        return;
    }
    if (data.referenceType.id === 'external') {
        Linking.openURL(data.reference);
        return;
    }
    if (data.referenceType.id === 'category') {
        nav.navigate('Search', { category: data.reference });
        return;
    }
    if (data.referenceType.id === 'car') {
        nav.navigate('ProductDetails', { id: data.reference });
        return;
    }
    if (data.referenceType.id === 'car_tag') {
        nav.navigate('Search', { tags: data.reference });
        return;
    }
}

export const convertArabicToEnglishNumbers = (text) => {
    return text.replace(/[٠١٢٣٤٥٦٧٨٩]/g, (digit) =>
        "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(digit)]
    );
}

export const convertMileToKm = (counter, typeId) => {
    if (typeId === 'MILE') {
        const calculatedCounter = counter * 1.6 + 1000;
        return parseInt(Math.ceil(calculatedCounter / 1000) * 1000);
    }
    return parseInt(counter);
}

export const cdnImage = (image, quality = 75, width = 100) => {
    return new URL(`/cdn-cgi/image/width=${width},quality=${quality},format=auto/${image}`, WEB_LINK).href;
}

export const parseNum = new Intl.NumberFormat("en", {});