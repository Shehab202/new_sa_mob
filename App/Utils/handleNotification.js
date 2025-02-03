import notifee, { EventType } from "@notifee/react-native";

export const displayNotification = async (data) => {
    // console.log("DATA RECIEVED IN NOTIFICATIONS:::: ", data);
    const channelId = await notifee.createChannel({
        id: "default",
        name: "Default Channel",
    });

    await notifee.displayNotification({
        title: data.notification.title,
        body: data.notification.body,
        android: {
            channelId,
            smallIcon: "ic_notification",
            // pressAction is needed if you want the notification to open the app when pressed
            pressAction: {
                id: 'default',
                data: data,
            },
        },
    });
}