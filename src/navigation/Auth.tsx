

import { createStackNavigator } from '@react-navigation/stack';
import Login from '../screens/Auth/Login';
import SignUp from '../screens/Auth/SignUp';
import ForgetPassword from '../screens/Auth/ForgetPassword';
import Otp from '../screens/Auth/Otp';
import ConfirmPassword from '../screens/Auth/ConfirmPassword';
import Biometric from '../screens/Auth/Biometric';
import Onboarding from '../screens/Auth/Onboarding';

const Stack = createStackNavigator();

export default function Auth() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="ForgetPassword" component={ForgetPassword} />
      <Stack.Screen name="Otp" component={Otp} />
      <Stack.Screen name="ConfirmPassword" component={ConfirmPassword} />
      <Stack.Screen name="Biometric" component={Biometric} />
    </Stack.Navigator>
  );
}
