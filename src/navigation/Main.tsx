import { createStackNavigator } from "@react-navigation/stack";
import TabsScreen from "./Tabs";
const Stack = createStackNavigator();
const Main = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Tabs" component={TabsScreen} />
        </Stack.Navigator>
    );
};

export default Main;