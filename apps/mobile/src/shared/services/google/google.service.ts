// import {
//     GoogleSignin,
//     isSuccessResponse,
// } from "@react-native-google-signin/google-signin";

// export class GoogleAuthService {
//     static async signIn() {
//         await GoogleSignin.hasPlayServices();

//         const response = await GoogleSignin.signIn();

//         if (!isSuccessResponse(response)) {
//             throw new Error("Google sign-in was cancelled.");
//         }

//         return response.data;
//     }

//     static async signOut() {
//         await GoogleSignin.signOut();
//     }
// }