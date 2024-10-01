import { I18nManager, LogBox, AppRegistry } from 'react-native';
import { name as appName } from './app.json';
import App from './App/App';

LogBox.ignoreAllLogs();

AppRegistry.registerComponent(appName, () => App)
