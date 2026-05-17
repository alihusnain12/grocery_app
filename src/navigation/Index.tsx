import { createStackNavigator } from '@react-navigation/stack';
import Main from './Main';
import Auth from './Auth';
import SplashScreen from '../screens/Auth/SplashScreen';

const Stack = createStackNavigator();

export default function Index() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="SplashScreen"
    >
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="Auth" component={Auth} />
      <Stack.Screen name="Main" component={Main} />
    </Stack.Navigator>
  );
}
