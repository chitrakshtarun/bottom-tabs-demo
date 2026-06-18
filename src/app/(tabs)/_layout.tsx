import { Tabs } from "@/components/bottom-tabs";
import { Platform, type ImageSourcePropType } from "react-native";
import type { AppleIcon } from "react-native-bottom-tabs";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const ICON_SIZE = 24;

// Platform.select otherwise collapses the iOS (AppleIcon) and Android (image)
// branches to one return type; type it explicitly as the tabBarIcon signature.
type TabBarIconFn = (props: { focused: boolean }) => ImageSourcePropType | AppleIcon;

export default function TabsLayout() {
  return (
    <Tabs>
      {/* Fill <-> no-fill */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: Platform.select<TabBarIconFn>({
            ios: ({ focused }) => ({ sfSymbol: focused ? "house.fill" : "house" }),
            android: ({ focused }) =>
              MaterialCommunityIcons.getImageSourceSync(focused ? "home" : "home-outline", ICON_SIZE),
          }),
        }}
      />
      {/* Icon 1 <-> Icon 2 (two distinct icons) */}
      <Tabs.Screen
        name="swap"
        options={{
          title: "Swap",
          tabBarIcon: Platform.select<TabBarIconFn>({
            ios: ({ focused }) => ({ sfSymbol: focused ? "sun.max.fill" : "moon.fill" }),
            android: ({ focused }) =>
              MaterialCommunityIcons.getImageSourceSync(focused ? "weather-sunny" : "weather-night", ICON_SIZE),
          }),
        }}
      />
      {/* No change at all */}
      <Tabs.Screen
        name="static"
        options={{
          title: "Static",
          tabBarIcon: Platform.select<TabBarIconFn>({
            ios: () => ({ sfSymbol: "gearshape" }),
            android: () => MaterialCommunityIcons.getImageSourceSync("cog", ICON_SIZE),
          }),
        }}
      />
      {/* Fill <-> no-fill */}
      <Tabs.Screen
        name="bell"
        options={{
          title: "Bell",
          tabBarIcon: Platform.select<TabBarIconFn>({
            ios: ({ focused }) => ({ sfSymbol: focused ? "bell.fill" : "bell" }),
            android: ({ focused }) =>
              MaterialCommunityIcons.getImageSourceSync(focused ? "bell" : "bell-outline", ICON_SIZE),
          }),
        }}
      />
    </Tabs>
  );
}
