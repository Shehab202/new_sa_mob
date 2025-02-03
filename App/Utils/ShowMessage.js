import { I18nManager, Platform } from 'react-native';
import Snackbar from 'react-native-snackbar';
import colors from './colors';

export default showMessage = (message, type = 'success') => {
    let parseMessage = () => {
        try {
            console.log("MESSAGE::: ", message);
            if (message && message.errors && Array.isArray(message.errors)) {
                return message.errors[0].msg;
            }
            else if (Array.isArray(message)) {
                return message[0].msg;
            }
            else if (typeof message === 'string') {
                return message;
            }
            else if (typeof message === 'object') {
                return message.errors || message.message || message.error || (I18nManager.isRTL ? 'خطأ في الاتصال' : 'Connection error');
            }
            else {
                return I18nManager.isRTL ? 'خطأ في الاتصال' : 'Connection error';
            }
        }
        catch (error) {
            return I18nManager.isRTL ? 'خطأ في الاتصال' : 'Connection error';
        }
    }

    if (message) {
        Snackbar.show({
            text: parseMessage(),
            duration: Snackbar.LENGTH_SHORT,
            backgroundColor: type === 'info' ? colors.info : type === 'fail' ? colors.failure : colors.success,
            fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Regular' : 'Helvetica_Neue_LT_Arabic',
            rtl: I18nManager.isRTL,
            action: {
                text: I18nManager.isRTL ? 'حسناً' : 'Ok',
                textColor: 'white',
                // onPress: () => { /* Do something. */ },
            },
        });
    }
}