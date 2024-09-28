import { I18nManager, LogBox, AppRegistry } from 'react-native';
import { name as appName } from './app.json';
import App from './App/App';

I18nManager.allowRTL(false);
LogBox.ignoreAllLogs();

AppRegistry.registerComponent(appName, () => App)
