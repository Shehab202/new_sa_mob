import { I18nManager, LogBox, FlatList, ScrollView, SectionList, AppRegistry, DevSettings, NativeModules, Platform } from 'react-native';
import { name as appName } from './app.json';
import App from './App/App';

FlatList.defaultProps = FlatList.defaultProps || {}
FlatList.defaultProps.removeClippedSubviews = false
ScrollView.defaultProps = ScrollView.defaultProps || {}
ScrollView.defaultProps.removeClippedSubviews = false
SectionList.defaultProps = SectionList.defaultProps || {}
SectionList.defaultProps.removeClippedSubviews = false

LogBox.ignoreAllLogs();

if (__DEV__ && Platform.OS === 'ios') {
    DevSettings.addMenuItem('Debugging iOS', () => {
        NativeModules.DevSettings.setIsDebuggingRemotely(true);
    });
}

AppRegistry.registerComponent(appName, () => App)
