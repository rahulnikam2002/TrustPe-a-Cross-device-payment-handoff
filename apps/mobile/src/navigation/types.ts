import { DeviceRole } from '@trustpe/types';
import { IPaymentRequestPendingScreenData, NotificationPayload, UpiPaymentData } from '../types';

export type AuthStackParamList = {
    Login: undefined;
};

// Screens rendered once the user is authenticated.
export type RootStackParamList = {
    Splash: undefined;
    Setup: undefined;
    Main: undefined;
    Scanner: undefined;
    Amount: { upiData: UpiPaymentData };
    Approval: { payload: NotificationPayload };
    PaymentDetails: { upiData: any };
    PairDevice: undefined;
    JoinDevice: undefined;
    Profile: undefined;
    About: undefined;
    DeviceRegister: undefined;
    RegisterDeviceInformation: {
        deviceRole: DeviceRole;
    };
    DeviceRegisterStack: undefined;
    PrimaryDevicePairing: undefined;
    PaymentDevicePairing: undefined;
    EnterUPIID: undefined;
    PaymentRequestPending: IPaymentRequestPendingScreenData
};

export type MainTabParamList = {
    Home: undefined;
    History: undefined;
    Devices: undefined;
    Settings: undefined;
    Scan: undefined;
};

declare global {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}
