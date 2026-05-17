import type { NativeStackScreenProps } from '@react-navigation/native-stack';
// Note: If you are using the older legacy stack, use this import instead:
// import type { StackScreenProps } from '@react-navigation/stack';

// 1. Define every screen name and what parameters it accepts
export type RootStackParamList = {
  Splash: undefined;        // No params passed
  Auth: undefined;          // No params passed
  Onboarding: undefined;    // No params passed
  Login: undefined;         // No params passed
  SignUp: undefined
  ForgetPassword:undefined;
  ConfirmPassword:undefined;
  Otp:undefined;
  Biometric:undefined;
  Main:undefined
//   Details: { id: string };  // Example screen with an 'id' parameter
};

// 2. (Optional but helpful) Create helper types for your individual screens
export type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;
export type AuthScreenProps = NativeStackScreenProps<RootStackParamList, 'Auth'>;