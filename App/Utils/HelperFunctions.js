import { GOOGLE_API_KEY, GOOGLE_MAPS_GEOCODING } from "../configs";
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

export const calculatePrice = (data, CompanyStaticData) => {
    // console.log('data in price 1', data, CompanyStaticData)
    let totalPrice = data?.price
    if (data.currency) {
        let totalPriceExchange = data?.price * data?.currency?.exchangePrice
        let totalPriceExchange_1 = data?.currency?.shippingValueOutsideSaudi * data?.currency?.exchangePrice

        let totalPrice_1 = totalPriceExchange + totalPriceExchange_1;
        // console.log('c_1',totalPrice_1)
        let totalPrice_2 = totalPrice_1 + (totalPrice_1 * (Number(CompanyStaticData?.customsFees) / 100));
        // console.log('c_2',totalPrice)
        let totalPrice_3 = totalPrice_2 + (totalPrice_2 * (Number(CompanyStaticData?.valueAddedTax) / 100));
        // console.log('c_3',totalPrice)
        let customsFeesAtPortInSaudi = Number(totalPrice_3) + (Number(data?.currency?.customsFeesAtPortInSaudi))
        let carWarrantyFees = Number(customsFeesAtPortInSaudi) + (Number(data?.currency?.carWarrantyFees))
        let shippingValueToCompany = Number(carWarrantyFees) + (Number(data?.currency?.shippingValueToCompany))
        let feesForPlates = Number(shippingValueToCompany) + (Number(data?.currency?.feesForPlates))
        let additionalCosts = Number(feesForPlates) + (Number(data?.currency?.additionalCosts))
        let anotherFees = Number(additionalCosts) + (Number(data?.currency?.anotherFees))
        totalPrice = Math.ceil(anotherFees / 1000) * 1000;
        // console.log('data in price 2', totalPrice)

        return [parseInt(totalPrice), parseInt(totalPrice - (totalPrice * (data?.offer / 100)))];
    }
    return [parseInt(data?.price), parseInt(data?.priceAfterOffer)];
}

export const calculatePriceOrder = (prod) => {
    if (prod.currency) {
        let totalPriceExchange = prod?.product?.priceAfterOffer * prod?.exchangePrice
        let totalPriceExchange_1 = prod?.shippingValueOutsideSaudi * prod?.exchangePrice

        let totalPrice_1 = totalPriceExchange + totalPriceExchange_1;
        // console.log('c_1',totalPrice_1)
        let totalPrice_2 = totalPrice_1 + (totalPrice_1 * (Number(prod?.customsFees) / 100));
        // console.log('c_2',totalPrice)
        let totalPrice_3 = totalPrice_2 + (totalPrice_2 * (Number(prod?.valueAddedTax) / 100));
        // console.log('c_3',totalPrice)
        let customsFeesAtPortInSaudi = Number(totalPrice_3) + (Number(prod?.customsFeesAtPortInSaudi))
        let carWarrantyFees = Number(customsFeesAtPortInSaudi) + (Number(prod?.carWarrantyFees))
        let shippingValueToCompany = Number(carWarrantyFees) + (Number(prod?.shippingValueToCompany))
        let feesForPlates = Number(shippingValueToCompany) + (Number(prod?.feesForPlates))
        let additionalCosts = Number(feesForPlates) + (Number(prod?.additionalCosts))
        let anotherFees = Number(additionalCosts) + (Number(prod?.anotherFees))
        let totalPrice = Math.ceil(anotherFees/1000)*1000;
        return parseInt(totalPrice);
      }
      return parseInt(prod?.product?.priceAfterOffer);
}
