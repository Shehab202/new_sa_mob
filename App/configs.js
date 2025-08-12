// export const API_ENDPOINT = '';
// export const API_SOKET = '';
// .v6_${DEVELOPMENT ? "Test" : "Prod"}
export const TEST_RELEASE = `v4-Test`; //v3-Test
export const DEVELOPMENT = true;

export const API_ENDPOINT = 'https://www.yourcar-d.com/Sayartk-Backend';
export const API_ENDPOINT1 = DEVELOPMENT ? 'https://test-api.yourcar-d.com/api' : 'https://api.yourcar-d.com/api';
export const API_ENDPOINT1_ASSET = DEVELOPMENT ? 'https://test-api.yourcar-d.com' : 'https://api.yourcar-d.com';
// https://test-api.yourcar-d.com/api
// https://api.yourcar-d.com/api

// https://test-api.yourcar-d.com
// https://api.yourcar-d.com

// http://apis-test.195.35.56.151.sslip.io/api New test API
// http://apis.195.35.56.151.sslip.io/api New production API

export const API_SOKET = DEVELOPMENT ? 'wss://test-api.yourcar-d.com' : 'wss://api.yourcar-d.com';
// wss://test-api.yourcar-d.com
// wss://api.yourcar-d.com
export const API_PAYMENT = DEVELOPMENT ? 'https://eu-test.oppwa.com' : 'https://oppwa.com';
// https://eu-test.oppwa.com
// https://oppwa.com
export const WEB_LINK = DEVELOPMENT ? 'https://test.yourcar-d.com' : 'https://www.yourcar-d.com';
// https://www.test.yourcar-d.com
// https://www.yourcar-d.com
export const DEFAULT_RTL = true;

export const PHONE_REG_EXP = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;
export const PASSWORD_REG_EXP = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const GOOGLE_PLACES_APIKEY = 'AIzaSyDPaYmuMFOA35lxIe511DCKBObq4WSO4qE';
export const GOOGLE_MAPS_GEOCODING = "https://maps.googleapis.com/maps/api/geocode/json";
export const APPLINK = DEVELOPMENT ? "https://test.yourcar-d.com/" : 'https://yourcar-d.com/';
// https://test.yourcar-d.com/
// https://yourcar-d.com/

export const IOS_STORE_LINK = "https://apps.apple.com/eg/app/%D8%B3%D9%8A%D8%A7%D8%B1%D8%AA%D9%83-%D8%BA%D9%8A%D8%B1/id1626728467";
export const ANDROID_STORE_LINK = "https://play.google.com/store/apps/details?id=com.syartak&gl=US";