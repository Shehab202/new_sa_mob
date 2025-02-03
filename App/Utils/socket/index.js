import { closeChatSocket, openChatSocket } from "./chatSocket";
import { closeUtilsSocket, openUtilsSocket } from "./utilsSocket"

export const startSocket = () => {
    openUtilsSocket();
    // openChatSocket();
}

export const closeSocket = () => {
    closeUtilsSocket();
    // closeChatSocket();
}