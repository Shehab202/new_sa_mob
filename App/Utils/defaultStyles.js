import Images from "../Assets/Images";
import colors from "./colors";
import { responsiveFontSize, scale, scaledHeight, scaledWidth } from "./responsiveUtils";
import { Platform } from 'react-native';
import { SafeAreaView, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { TEST_RELEASE } from "../configs";

export default {
    statusBarPrimary: {
        headerShown: false,
        statusBarStyle: 'light',
        statusBarColor: colors.statusBarPrimary
    },
    modalOptions: {
        presentation: "transparentModal", 
        animation: "slide_from_bottom",
    },
    text: {
        fontSize: responsiveFontSize(Platform.OS === 'ios' ? 6.5 : 7),
        color: colors.textPrimary,
        fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Regular' : 'Helvetica_Neue_LT_Arabic',
        // paddingTop: Platform.OS === 'ios' ? 0 : scale(2),
        paddingBottom: Platform.OS === 'ios' ? 0 : scale(2),
    },
    textBold: {
        fontSize: responsiveFontSize(Platform.OS === 'ios' ? 6.5 : 7),
        color: colors.textPrimary,
        fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Bold' : 'helvetica-neue-w23-for-sky-bd',
    },
    textSemiBold: {
        fontSize: responsiveFontSize(Platform.OS === 'ios' ? 6.5 : 7),
        color: colors.textPrimary,
        fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Regular' : 'Helvetica_Neue_LT_Arabic',
    },
    button: {
        borderRadius: scale(20),
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: scale(2),
        paddingBottom: scale(4),
        paddingHorizontal: scale(4),
        borderWidth: 2, borderColor: "white",
    },
    buttonLoading: "white",
    icon: {
        color: 'white'
    },
    imageDefaultIcon: Images.logoDefault,
    inputTitleText: {
        fontSize: responsiveFontSize(Platform.OS === 'ios' ? 6 : 6.5),
        color: colors.textPrimary,
        fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Regular' : 'Helvetica_Neue_LT_Arabic'
    },
    inputContainer: {
        borderWidth: 0,
        backgroundColor: 'transparent',
        paddingHorizontal: scale(10),
    },
    input: {
        flex: 1,
        color: "white",
        fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Regular' : 'Helvetica_Neue_LT_Arabic',
        paddingTop: Platform.OS === 'ios' ? scale(5) : scale(0),
        paddingBottom: Platform.OS === 'ios' ? scale(7) : scale(8)
    },
    inputPlaceholderColor: "#8D8D8D",
    inputError: {
        paddingHorizontal: scale(5),
        fontSize: responsiveFontSize(Platform.OS === 'ios' ? 5 : 5.5),
        color: colors.highlight,
        fontFamily: Platform.OS === 'ios' ? 'NotoKufiArabic-Regular' : 'Helvetica_Neue_LT_Arabic'
    },
    toastSuccess: 'white',
    toastFailure: 'white',
    toastInfo: 'white',
    headerContainer: {
        height: scaledHeight(7.5),
        backgroundColor: "transparent",
        flexDirection: 'row',
    },
    elevationGame: (opacity = 0.1, shadowColor = 'black', shadowRadius = 6, shadowOffsetH = -6) => {
        return {
            shadowOpacity: Platform.OS === 'ios' && opacity > 0.3 ? opacity - 0.35 : opacity,
            shadowColor: shadowColor,
            shadowRadius: shadowRadius,
            shadowOffset: { width: 0, height: shadowOffsetH }
        }
    },
    iosMargin: () => { 
        if ((Platform.OS === 'ios' || (Platform.OS === 'android' && Platform.Version > 34)) && !TEST_RELEASE) {
            const insets = useSafeAreaInsets();
            return { marginTop: insets.top };
        }
        return {};
    },
    iosPadding: () => {
        if (Platform.OS === 'ios' || (Platform.OS === 'android' && Platform.Version > 34)) {
            const insets = useSafeAreaInsets();
            return { paddingTop: insets.top };
        }
        return {};
    },
    iosBottomMargin: () => {
        if (Platform.OS === 'ios' || (Platform.OS === 'android' && Platform.Version > 34)) {
            const insets = useSafeAreaInsets();
            return { paddingBottom: insets.bottom - scaledHeight(1) };
        }
        return {};
    },
    insetTop: () => {
        const insets = useSafeAreaInsets();
        return insets.top;
    },
    marginTab: scaledHeight(13),
    circle: (size) => {
        return {
            width: scaledWidth(size),
            height: scaledWidth(size),
            borderRadius: scaledWidth(size) / 2,
        }
    }
}