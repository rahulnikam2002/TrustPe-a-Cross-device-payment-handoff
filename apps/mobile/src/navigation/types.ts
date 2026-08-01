import { NotificationPayload, UpiPaymentData } from '../types';

export type RootStackParamList = {
    Splash: undefined;
    Setup: undefined;
    Main: undefined;
    Scanner: undefined;
    Amount: { upiData: UpiPaymentData };
    Approval: { payload: NotificationPayload };
    PaymentDetails: { paymentRequestId: string };
    PairDevice: undefined;
    JoinDevice: undefined;
    Profile: undefined;
    About: undefined;
    Login: undefined;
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
