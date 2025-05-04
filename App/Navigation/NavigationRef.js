
import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

export function reduxNavigate(name, props) {
    if (navigationRef.isReady()) {
        // console.log("current name screen:::: ", navigationRef.get())
        navigationRef.navigate(name, props);
    }
    else {
        console.log("NAV REF IS NOT READY:::: ");
    }
}

export function reduxPop() {
    if (navigationRef.isReady()) {
        navigationRef.goBack();
    }
    else {
        console.log("NAV REF IS NOT READY:::: ");
    }
}