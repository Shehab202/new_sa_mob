import { APPLINK } from "./configs";

const linking = {
    prefixes: [APPLINK],
    config: {
        screens: {
            AppScreenNavigation: {
                initialRouteName: 'TabNavigation',
                screens: {
                    ProductDetails: {
                        path: 'car/:id',
                        parse: {
                            id: id => `${id}`
                        }
                    },
                    OrderDetails: {
                        path: 'orders/:id',
                        parse: {
                            id: id => `${id}`
                        }
                    }
                }
            },
        }
    }
};

export default linking;