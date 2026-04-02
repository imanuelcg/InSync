import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Text } from "react-native";

import InSync from "./src/InSync";
import { WallFeed } from "./src/features/feed/WallFeed";
import { YOU } from "./src/features/insync/config";

const Tab = createBottomTabNavigator();

function TabIcon({ emoji, focused }) {
  return <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.4 }}>{emoji}</Text>;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: "#FAF8F4",
              borderTopColor: "#EAE5DC",
            },
            tabBarActiveTintColor: YOU.main,
            tabBarInactiveTintColor: "#AAA",
            tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
          }}
        >
          <Tab.Screen
            name="Calendar"
            component={InSync}
            options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="📅" focused={focused} /> }}
          />
          <Tab.Screen
            name="Feed"
            component={WallFeed}
            options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🖼️" focused={focused} /> }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
