import React, { useEffect } from 'react';
import defaultStyles from '../Utils/defaultStyles';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import TabNavigation from './TabNavigation';
import Terms from '../Screens/Terms/Terms';
import Settings from '../Screens/Settings/Settings';
import Login from '../Screens/Login/Login';
import { ForgetPassword } from '../Screens/ForgetPassword/ForgetPassword';
import LogoutModal from '../Screens/Tabs/More/LogoutModal';
import Signup from '../Screens/Signup/Signup';
import ServiceUnavailableModal from '../Screens/Tabs/Home/ServiceUnavailableModal';
import Notifications from '../Screens/Notifications/Notifications';
import OurServices from '../Screens/OurServices/OurServices';
import FAQ from '../Screens/FAQ/FAQ';
import Branches from '../Screens/Branches/Branches';
import ContactUs from '../Screens/ContactUs/ContactUs';
import TypesModal from '../Screens/ContactUs/TypesModal';
import LoginModal from '../Screens/Tabs/More/LoginModal';
import HomeContactModal from '../Screens/ContactUs/HomeContactModal';
import Search from '../Screens/Search/Search';
import ArrangeFilterModal from '../Screens/Search/ArrangeFilterModal';
import FilterModal from '../Screens/Search/FilterModal';
import ListModal from '../Screens/Search/ListModal';
import ProductDetails from '../Screens/ProductDetails/ProductDetails';
import ShipmentModal from '../Screens/ProductDetails/ShipmentModal';
import VehicleRequestModal from '../Screens/Tabs/Home/VehicleRequestModal';
import AddressesList from '../Screens/AddressesList/AddressesList';
import AddAddress from '../Screens/AddressesList/AddAddress';
import TrackedOffers from '../Screens/TrackedOffers/TrackedOffers';
import TrackOffersModal from '../Screens/TrackedOffers/TrackOffersModal';
import TrackOfferSuccessModal from '../Screens/TrackedOffers/TrackOfferSuccessModal';
import Category from '../Screens/Category/Category';
import RequestSuccessModal from '../Screens/Tabs/Home/RequestSuccessModal';
import AddToCartSuccessModal from '../Screens/Tabs/Cart/AddToCartSuccessModal';
import Cart from '../Screens/Tabs/Cart/Cart';
import ChooseAddressModal from '../Screens/Tabs/Cart/ChooseAddressModal';
import OrderConfirmedModal from '../Screens/Tabs/Cart/OrderConfirmedModal';
import Profile from '../Screens/Profile/Profile';
import DeleteAccountModal from '../Screens/Profile/DeleteAccountModal';
import OrderDetails from '../Screens/Tabs/MyOrders/OrderDetails';
import FilterOrderModal from '../Screens/Tabs/MyOrders/FilterOrderModal';
import Privacy from '../Screens/Privacy/Privacy';
import InstallmentModal from '../Screens/ProductDetails/InstallmentModal';
import DeleteAddressModal from '../Screens/AddressesList/DeleteAddressModal';
import DeleteCartModal from '../Screens/Tabs/Cart/DeleteCartModal';
import Brands from '../Screens/Brands/Brands';
import WelcomeModal from '../Screens/Tabs/Home/WelcomeModal';
import GatewayPayment from '../Screens/Tabs/Cart/GatewayPayment';
import Story from '../Screens/Stories/Story';
import ImageZoom from '../Screens/ProductDetails/ImageZoom';
import AutomaticReceiptModal from '../Screens/Tabs/Cart/AutomaticReceiptModal';
import PaymentFailedModal from '../Screens/Tabs/Cart/PaymentFailedModal';
import ServiceRequestModal from '../Screens/Tabs/Home/ServiceRequestModal';
import AddonsModal from '../Screens/ProductDetails/AddonsModal';

const Stack = createNativeStackNavigator();

const AppScreenNavigation = (props) => {

    return (
        <Stack.Navigator initialRouteName='TabNavigation'>
            <Stack.Screen name="TabNavigation" component={TabNavigation} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Cart" component={Cart} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Terms" component={Terms} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Privacy" component={Privacy} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Settings" component={Settings} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Login" component={Login} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="ForgetPassword" component={ForgetPassword} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Signup" component={Signup} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Notifications" component={Notifications} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="OurServices" component={OurServices} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="FAQ" component={FAQ} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Branches" component={Branches} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="ContactUs" component={ContactUs} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Search" component={Search} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="ProductDetails" component={ProductDetails} options={{ ...defaultStyles.statusBarPrimary, animation: 'none' }} />
            <Stack.Screen name="AddressesList" component={AddressesList} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="AddAddress" component={AddAddress} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="TrackedOffers" component={TrackedOffers} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Category" component={Category} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Profile" component={Profile} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="OrderDetails" component={OrderDetails} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="Brands" component={Brands} options={defaultStyles.statusBarPrimary} />
            <Stack.Screen name="GatewayPayment" component={GatewayPayment} options={defaultStyles.statusBarPrimary} />
            {/* { MODALS } */}
            <Stack.Screen name="LogoutModal" component={LogoutModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="LoginModal" component={LoginModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="ServiceUnavailableModal" component={ServiceUnavailableModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="TypesModal" component={TypesModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="HomeContactModal" component={HomeContactModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="ArrangeFilterModal" component={ArrangeFilterModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="FilterModal" component={FilterModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="ListModal" component={ListModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="ShipmentModal" component={ShipmentModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="VehicleRequestModal" component={VehicleRequestModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="TrackOffersModal" component={TrackOffersModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="TrackOfferSuccessModal" component={TrackOfferSuccessModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="RequestSuccessModal" component={RequestSuccessModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="AddToCartSuccessModal" component={AddToCartSuccessModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="ChooseAddressModal" component={ChooseAddressModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="OrderConfirmedModal" component={OrderConfirmedModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="DeleteAccountModal" component={DeleteAccountModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="FilterOrderModal" component={FilterOrderModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="InstallmentModal" component={InstallmentModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="DeleteAddressModal" component={DeleteAddressModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="DeleteCartModal" component={DeleteCartModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="WelcomeModal" component={WelcomeModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="AutomaticReceiptModal" component={AutomaticReceiptModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="PaymentFailedModal" component={PaymentFailedModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="Story" component={Story} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="ImageZoom" component={ImageZoom} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="ServiceRequestModal" component={ServiceRequestModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
            <Stack.Screen name="AddonsModal" component={AddonsModal} options={{ ...defaultStyles.statusBarPrimary, ...defaultStyles.modalOptions }} />
        </Stack.Navigator>
    );
}

export default AppScreenNavigation;