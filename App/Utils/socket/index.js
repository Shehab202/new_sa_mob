import { closeUtilsSocket, openUtilsSocket } from "./utilsSocket"

export const startSocket = () => {
    openUtilsSocket();
}

export const closeSocket = () => {
    closeUtilsSocket();
}