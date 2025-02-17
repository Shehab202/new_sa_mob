import { Linking } from 'react-native';
import notifee, { EventType } from "@notifee/react-native";
import { APPLINK } from '../configs';

export const displayNotification = async (data) => {
    console.log("DATA RECIEVED IN NOTIFICATIONS:::: ", data);
    const channelId = await notifee.createChannel({
        id: "default",
        name: "Default Channel",
    });

    await notifee.displayNotification({
        title: data.notification.title,
        body: data.notification.body,
        data: data.data,
        android: {
            channelId,
            smallIcon: "ic_notification",
            // pressAction is needed if you want the notification to open the app when pressed
        },
    });
}

export const registerForegroundAndBackgroundEvents = () => {

    notifee.onBackgroundEvent(async ({ type, detail, headless }) => {
        if (type === EventType.PRESS) {
            // Update remote API
            try {
                let notfData = JSON.parse(detail.notification.data.notification);
                console.log("DETIALS NOTIF ::: ", notfData);
                if (notfData.subjectType === 'car_order') {
                    Linking.openURL(`${APPLINK}orders/${notfData.subject.id}`);
                    return;
                }
                if (notfData.subjectType === 'car') {
                    Linking.openURL(`${APPLINK}car/${notfData.subject.id}`);
                    return;
                }
            }
            catch (error) {
                console.log("ERROR OPEN BACKGROUND NOTIF:::: ", error);
            }
        }
    });

    notifee.onForegroundEvent(({ type, detail }) => {
        if (type === EventType.PRESS) {
            try {
                let notfData = JSON.parse(detail.notification.data.notification);
                console.log("DETIALS NOTIF ::: ", notfData);
                if (notfData.subjectType === 'car_order') {
                    Linking.openURL(`${APPLINK}orders/${notfData.subject.id}`);
                    return;
                }
                if (notfData.subjectType === 'car') {
                    Linking.openURL(`${APPLINK}car/${notfData.subject.id}`);
                    return;
                }
            }
            catch (error) {
                console.log("ERROR OPEN BACKGROUND NOTIF:::: ", error);
            }
        }
    });
}