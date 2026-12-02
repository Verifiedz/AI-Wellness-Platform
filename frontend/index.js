import { registerRootComponent } from 'expo';

import App from './App';
import { installWebAlert } from './src/utils/webAlert';

// Alert.alert is a no-op on react-native-web; give the browser build real dialogs.
installWebAlert();

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
