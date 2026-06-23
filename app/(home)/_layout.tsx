import React from "react";
import { Tabs } from "expo-router";
import { Colors } from "@/assets/Color";
import Ionicons from "@expo/vector-icons/Ionicons";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Feather from "@expo/vector-icons/Feather";
import Fontisto from "@expo/vector-icons/Fontisto";
import { View } from "react-native";

export default function _layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.PRIMARY,
        tabBarInactiveTintColor: Colors.dark.text,
        tabBarStyle: {
          backgroundColor: Colors.SECONDARY,
          paddingBottom: 14,
          height: 75,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "bold" },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name="home" size={focused ? 30 : 24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="medicine"
        options={{
          title: "Medicine",
          tabBarIcon: ({ color, focused }) => (
            <AntDesign
              name="medicine-box"
              size={focused ? 30 : 22}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="prescription"
        options={{
          title: "Prescription",
          tabBarIcon: ({ color }) => (
            <View
              style={{
                backgroundColor: Colors.SECONDARY,
                width: 55,
                height: 55,
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
                marginTop: -24,
              }}
            >
              <MaterialIcons name="document-scanner" size={36} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="order"
        options={{
          title: "Orders",
          tabBarIcon: ({ color, focused }) => (
            <Feather name="truck" size={focused ? 30 : 24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="blood"
        options={{
          title: "Blood",
          tabBarIcon: ({ color, focused }) => (
            <Fontisto
              name="blood-drop"
              size={focused ? 27 : 24}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
