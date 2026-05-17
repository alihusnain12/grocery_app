import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Platform, StyleSheet, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Home from "../screens/Main/Tabs/Home";
import Profile from "../screens/Main/Tabs/Profile";
import Chat from "../screens/Main/Tabs/Chat";
// Add your remaining screens here
// import Orders from "../screens/Main/Tabs/Orders";
// import Support from "../screens/Main/Tabs/Support";

import { Colors } from "../utils/Colors";

const Tabs = createBottomTabNavigator();

// Icon map — tab name → Ionicons outline name
const ICONS: Record<string, string> = {
  Home:    "home-outline",
  Food:    "restaurant-outline",
  Wishlist:"heart-outline",
  Orders:  "clipboard-outline",
  Support: "headset-outline",
};

const TabsScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,

        tabBarIcon: ({ focused }) => (
          <Ionicons
            name={ICONS[route.name] ?? "ellipse-outline"}
            size={22}
            color={focused ? Colors.white : "rgba(255,255,255,0.6)"}
          />
        ),

        tabBarStyle: {
          position: "absolute",
          left: 16,
          right: 16,
          bottom: insets.bottom > 0 ? insets.bottom : 12,
          height: 62,
          borderRadius: 32,
          backgroundColor: "#D94F00",
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: "#D94F00",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.35,
          shadowRadius: 12,
          paddingHorizontal: 8,
        },

        tabBarItemStyle: {
          borderRadius: 32,
          marginVertical: 8,
        },

        tabBarActiveTintColor: Colors.white,
        tabBarInactiveTintColor: "rgba(255,255,255,0.6)",
      })}
    >
      <Tabs.Screen name="Home"     component={Home} />
      <Tabs.Screen name="Food"     component={Home} />      {/* swap component */}
      <Tabs.Screen name="Wishlist" component={Profile} />   {/* swap component */}
      <Tabs.Screen name="Orders"   component={Chat} />      {/* swap component */}
      <Tabs.Screen name="Support"  component={Chat} />      {/* swap component */}
    </Tabs.Navigator>
  );
};

export default TabsScreen;