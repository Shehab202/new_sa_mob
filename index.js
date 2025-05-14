import { I18nManager, LogBox, AppRegistry, DevSettings, NativeModules, Platform } from 'react-native';
import { name as appName } from './app.json';
import App from './App/App';

LogBox.ignoreAllLogs();

if (__DEV__ && Platform.OS === 'ios') {
    DevSettings.addMenuItem('Debugging iOS', () => {
        NativeModules.DevSettings.setIsDebuggingRemotely(true);
    });
}

AppRegistry.registerComponent(appName, () => App)
